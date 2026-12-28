import {
  normalizeLanguage,
  languageLocale,
  type SupportedLanguage,
} from './ui/i18n/languages';
import { saveFile } from './files';
import { jsPDF } from 'jspdf';
import 'svg2pdf.js';
import type { Project } from './model';
import { exportRn2, completeRn2Geometry, importRn2 } from './rn2';
import { exportOpenRally } from './core/openrally';
import { fitPdfMarkers, safeSvg as sanitizeSvg } from './core/openrallyDrawing';
import { rn2IconResolver } from './rn2-icons';
import { osm, repository } from './services';
import { detailBounds } from './geometry';
import { routeSurfacePreview } from './ui/components/RouteBuilder/utils/routeSurfaces';
import {
  getSurfaceLabel,
  normalizeSurfaceKey,
} from './ui/components/RouteBuilder/utils/surfaces';
import i18n from './ui/i18n';
import { onlineReverse, useGeocoding } from './geocoding';
import { ROADBOOK_ENTRY_HEIGHT } from './pdfLayout';
import { profileLabel } from './ui/i18n/profileLabel';

type PdfSurface = {
  key: string;
  label: string;
  meters: number;
  percentage: number;
};

const surfaceColors = ['#7c3402', '#bc7442', '#d6aa8a', '#ddd6d0'];

const coordinateLabel = (point?: { lat: number; lon: number }) =>
  point ? `${point.lat.toFixed(5)}, ${point.lon.toFixed(5)}` : '-';

const compactPlaceLabel = (
  place: Awaited<ReturnType<typeof onlineReverse>>,
  fallback: string
) => {
  if (!place) return fallback;
  const address = place.address as Record<string, unknown>;
  const road =
    address.road ?? address.pedestrian ?? address.path ?? address.cycleway;
  const locality =
    address.city ??
    address.town ??
    address.village ??
    address.hamlet ??
    address.municipality ??
    address.county;
  const parts = [road, locality]
    .filter((value): value is string => typeof value === 'string' && !!value)
    .filter((value, index, values) => values.indexOf(value) === index);
  if (parts.length) return parts.join(', ');
  return place.displayName.split(',').slice(0, 2).join(',').trim() || fallback;
};

const pdfLocationLabels = async (
  start?: { lat: number; lon: number },
  finish?: { lat: number; lon: number }
) => {
  const fallback = [coordinateLabel(start), coordinateLabel(finish)] as const;
  if (!useGeocoding.getState().enabled || !start || !finish) return fallback;

  let timeoutId = 0;
  const timeout = new Promise<null>(resolve => {
    timeoutId = window.setTimeout(() => resolve(null), 7000);
  });
  const lookup = Promise.all([
    onlineReverse(start.lat, start.lon),
    onlineReverse(finish.lat, finish.lon),
  ]);
  const places = await Promise.race([lookup, timeout]);
  window.clearTimeout(timeoutId);
  if (!places) return fallback;
  return [
    compactPlaceLabel(places[0], fallback[0]),
    compactPlaceLabel(places[1], fallback[1]),
  ] as const;
};

const pdfRouteStats = (project: Project, language: SupportedLanguage) => {
  const preview = project.track ? routeSurfacePreview(project.track) : null;
  const bySurface = new Map<string, number>();
  let surfaceMeters = 0;

  for (const feature of preview?.features ?? []) {
    const properties = (feature.properties ?? {}) as Record<string, unknown>;
    const meters = Number(
      properties.length_m ?? properties['track-length'] ?? 0
    );
    if (!Number.isFinite(meters) || meters <= 0) continue;
    const surface = normalizeSurfaceKey(
      String(properties.surface ?? 'unknown')
    );
    bySurface.set(surface, (bySurface.get(surface) ?? 0) + meters);
    surfaceMeters += meters;
  }

  const declaredTrackLength = Number(
    project.track?.features[0]?.properties?.['track-length'] ?? 0
  );
  const entryLength = project.entries.at(-1)?.distance ?? 0;
  const totalMeters =
    (Number.isFinite(declaredTrackLength) && declaredTrackLength > 0
      ? declaredTrackLength
      : 0) ||
    surfaceMeters ||
    entryLength;

  const surfaces: PdfSurface[] = [...bySurface.entries()]
    .map(([key, meters]) => ({
      key,
      label: getSurfaceLabel(key, language),
      meters,
      percentage: surfaceMeters
        ? Math.max(1, Math.round((meters / surfaceMeters) * 100))
        : 0,
    }))
    .sort((left, right) => right.meters - left.meters);

  return { totalMeters, surfaces };
};

export async function saveRn2(project: Project) {
  if (project.openRally) throw new Error(i18n.t('errors.openRallyRn2'));
  let completed = project;
  const saved = await saveFile(
    `${project.name.replace(/[\\/:*?"<>|]/g, '-')}.rn2`,
    [{ name: 'Rally Navigator', extensions: ['rn2'] }],
    async () => {
      completed = await completeRn2Geometry(project, async entry => {
        const p = entry.turn.points[0],
          bounds = detailBounds({ lat: p.latitude, lon: p.longitude });
        return (await osm.query(bounds, 'detail')).features;
      });
      return JSON.stringify(exportRn2(completed), null, 2) + '\n';
    }
  );
  if (saved && completed !== project) await repository.save(completed);
}

// The legacy preview accepts missing images. A file export must report
// unusable graphics instead of silently substituting an empty drawing.
export function safeSvg(value: string): string {
  try {
    return sanitizeSvg(value);
  } catch {
    return '<svg xmlns="http://www.w3.org/2000/svg"/>';
  }
}

export async function exportProject(project: Project) {
  await saveFile(
    `${project.name}.roadbook.json`,
    [{ name: 'Roadbook-Projekt', extensions: ['json'] }],
    async () => JSON.stringify(project, null, 2)
  );
}
export async function exportGpx(project: Project) {
  if (!project.track) throw new Error('Zuerst die Route berechnen.');
  const esc = (s: string) =>
    s.replace(
      /[<>&"']/g,
      c =>
        ({
          '<': '&lt;',
          '>': '&gt;',
          '&': '&amp;',
          '"': '&quot;',
          "'": '&apos;',
        })[c]!
    );
  const body = `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RoadbookNavi" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>${esc(project.name)}</name><trkseg>${project.track.features[0].geometry.coordinates.map(c => `<trkpt lat="${c[1]}" lon="${c[0]}"><ele>${Number(c[2]) || 0}</ele></trkpt>`).join('')}</trkseg></trk></gpx>`;
  await saveFile(
    `${project.name}.gpx`,
    [{ name: 'GPX', extensions: ['gpx'] }],
    async () => body
  );
}

async function withRn2Icons(project: Project): Promise<Project> {
  const source = project.rn2Original || project.rn2Source;
  if (!source) return project;
  const resolver = await rn2IconResolver(source);
  const originals = importRn2(JSON.stringify(source), resolver).entries;
  if (project.rn2Original) return { ...project, entries: originals };
  const lookup = new Map(
    originals.map(entry => [entry.rn2WaypointIndex, entry])
  );
  return {
    ...project,
    entries: project.entries.map(entry => {
      const original = lookup.get(entry.rn2WaypointIndex);
      return original
        ? { ...entry, svg: original.svg, rn2NotesSvg: original.rn2NotesSvg }
        : entry;
    }),
  };
}

export async function saveOpenRally(
  project: Project,
  original = false,
  includeTrack = true
): Promise<void> {
  const name = project.name.replace(/[\\/:*?"<>|]/g, '-');
  await saveFile(
    `${name}.${original ? 'original.' : ''}openrally.gpx`,
    [{ name: 'OpenRally', extensions: ['gpx'] }],
    async () => {
      if (original) {
        if (!project.openRally) throw new Error(i18n.t('openRally:empty'));
        return project.openRally.original;
      }
      const resolved = await withRn2Icons(project);
      // Embedded FIA graphics include editor-specific styles and metadata.
      // Export the same self-contained shapes used for their PDF preview.
      if (!resolved.rn2Original && !resolved.rn2Source)
        return exportOpenRally(resolved, includeTrack);
      const entries = resolved.entries.map((entry, index) => {
        if (entry.rn2WaypointIndex === undefined) return entry;
        try {
          return {
            ...entry,
            svg: sanitizeSvg(entry.svg),
            rn2NotesSvg: entry.rn2NotesSvg && sanitizeSvg(entry.rn2NotesSvg),
          };
        } catch {
          throw new Error(
            i18n.t('openRally:entry', {
              row: index + 1,
              reason: i18n.t('openRally:drawing'),
            })
          );
        }
      });
      return exportOpenRally({ ...resolved, entries }, includeTrack);
    }
  );
}

// Generated route arrows need a smaller marker in svg2pdf. Other sources
// already supply their own viewport and marker geometry.
function fitGeneratedTulip(svg: Element, width: number, height: number) {
  for (const marker of svg.querySelectorAll('marker')) {
    marker.setAttribute('markerWidth', '2.4');
    marker.setAttribute('markerHeight', '2.4');
    marker.setAttribute('viewBox', '0 0 14 21');
    marker.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  }
  const box = (svg.getAttribute('viewBox') || '0 0 300 200')
    .trim()
    .split(/[ ,]+/)
    .map(Number);
  if (box.length === 4 && box.every(Number.isFinite)) {
    const [x, y, w, h] = box;
    svg.setAttribute(
      'viewBox',
      `${x + (w - width) / 2} ${y + (h - height) / 2} ${width} ${height}`
    );
  }
}

export async function renderPdf(
  project: Project,
  mode: 'roll' | 'a5' | 'screen' = 'roll',
  pdfLanguage = normalizeLanguage(i18n.resolvedLanguage)
): Promise<Uint8Array> {
  project = await withRn2Icons(project);
  if (!project.entries.length) throw new Error('Zuerst ein Roadbook erzeugen.');
  const pageWidth = 420;
  const titleHeight = 250;
  const entryHeight = ROADBOOK_ENTRY_HEIGHT;
  const totalHeight = titleHeight + project.entries.length * entryHeight + 50;
  // A5 is the download format, roll is the printable continuous format and
  // screen splits the same continuous layout into manageable render chunks.
  const a5 = mode === 'a5';
  const screen = mode === 'screen';
  const pageHeight = a5 ? 595 : screen ? 2050 : Math.min(totalHeight, 14400);

  const unit = (value: number) => value;
  const pdf = new jsPDF({
    unit: 'pt',
    format: [pageWidth, pageHeight],
    orientation: 'portrait',
    compress: true,
    putOnlyUsedFonts: true,
    precision: 4,
  });
  // jsPDF clamps custom page formats at 14,400 pt in its constructor. The
  // existing RoadbookNavi roll exporter intentionally uses taller media boxes,
  // so update the page after construction to keep the same one-page format.
  if (!a5 && !screen && totalHeight > 14400)
    (
      pdf.internal.pageSize as unknown as {
        setHeight: (height: number) => void;
      }
    ).setHeight(totalHeight);

  pdf.setProperties({
    title: project.name,
    subject: 'RoadbookNavi Roadbook',
    creator: 'RoadbookNavi',
  });
  const entryLabel = (index: number) => {
    const point = project.entries.at(index)?.turn.points[0];
    return coordinateLabel(
      point && { lat: point.latitude, lon: point.longitude }
    );
  };
  const pdfText = (key: string) =>
    i18n.getFixedT(pdfLanguage, 'roadbook')(`pdf.${key}`);
  const [startLabel, finishLabel] = project.openRally
    ? [entryLabel(0), entryLabel(-1)]
    : await pdfLocationLabels(project.waypoints[0], project.waypoints.at(-1));
  const routeStats = project.openRally
    ? { totalMeters: project.openRally.distance, surfaces: [] }
    : pdfRouteStats(project, pdfLanguage);
  const distanceLabel =
    routeStats.totalMeters >= 1000
      ? `${(routeStats.totalMeters / 1000).toFixed(project.openRally ? 3 : 1)} km`
      : `${Math.round(routeStats.totalMeters)} m`;
  const roadbookDate = new Intl.DateTimeFormat(languageLocale(pdfLanguage), {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(project.updatedAt || Date.now()));

  const margin = 20;
  const headerWidth = pageWidth - margin * 2;
  const accent = '#7c3402';
  const muted = '#6b625d';
  const panel = '#f4efeb';

  // Wordmark: position NAVI from ROADBOOK's measured width so the words never
  // overlap with different PDF font metrics.
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(unit(12));
  pdf.setTextColor('#191715');
  pdf.text('ROADBOOK', unit(margin), unit(18), { baseline: 'top' });
  const roadbookWordWidth = pdf.getTextWidth('ROADBOOK');
  pdf.setTextColor(accent);
  pdf.text('NAVI', unit(margin + roadbookWordWidth + 5), unit(18), {
    baseline: 'top',
  });
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(unit(8));
  pdf.setTextColor(muted);
  pdf.text(roadbookDate, unit(pageWidth - margin), unit(20), {
    align: 'right',
    baseline: 'top',
  });
  pdf.setDrawColor(accent);
  pdf.setLineWidth(unit(2));
  pdf.line(unit(margin), unit(38), unit(pageWidth - margin), unit(38));

  pdf.setTextColor('#191715');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(unit(19));
  const titleLines = pdf.splitTextToSize(project.name, headerWidth).slice(0, 2);
  pdf.text(titleLines, unit(margin), unit(49), {
    baseline: 'top',
    lineHeightFactor: 1.05,
  });

  const cardY = 94;
  const cardHeight = 48;
  const cardGap = 5;
  const cards = [
    [pdfText('distance'), distanceLabel],
    [
      pdfText('waypoints'),
      String(
        project.openRally ? project.entries.length : project.waypoints.length
      ),
    ],
  ];
  if (!project.openRally) {
    const profile = profileLabel(project.profile, pdfLanguage);
    cards.push([
      pdfText('profile'),
      profile.length > 28 ? `${profile.slice(0, 27)}...` : profile,
    ]);
  }
  const cardWidth = (headerWidth - cardGap * (cards.length - 1)) / cards.length;
  cards.forEach(([label, value], index) => {
    const x = margin + index * (cardWidth + cardGap);
    pdf.setFillColor(panel);
    pdf.roundedRect(
      unit(x),
      unit(cardY),
      unit(cardWidth),
      unit(cardHeight),
      3,
      3,
      'F'
    );
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(unit(6.5));
    pdf.setTextColor(muted);
    pdf.text(label, unit(x + 8), unit(cardY + 8), { baseline: 'top' });
    pdf.setFontSize(unit(index === 3 ? 9 : 13));
    pdf.setTextColor('#191715');
    pdf.text(value, unit(x + 8), unit(cardY + 23), {
      baseline: 'top',
      maxWidth: unit(cardWidth - 16),
    });
  });

  const locationY = 154;
  const locationWidth = (headerWidth - 16) / 2;
  [
    [pdfText('start'), startLabel],
    [pdfText('finish'), finishLabel],
  ].forEach(([label, value], index) => {
    const x = margin + index * (locationWidth + 16);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(unit(6.5));
    pdf.setTextColor(accent);
    pdf.text(label, unit(x), unit(locationY), { baseline: 'top' });
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(unit(8.5));
    pdf.setTextColor('#191715');
    const locationLines = pdf.splitTextToSize(value, locationWidth).slice(0, 2);
    pdf.text(locationLines, unit(x), unit(locationY + 12), {
      baseline: 'top',
      lineHeightFactor: 1.05,
    });
  });

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(unit(6.5));
  pdf.setTextColor(muted);
  pdf.text(pdfText('surface'), unit(margin), unit(190), { baseline: 'top' });

  const displayedSurfaces = routeStats.surfaces.slice(0, 4);
  const surfaceTotal =
    displayedSurfaces.reduce((sum, surface) => sum + surface.meters, 0) || 1;
  let surfaceX = margin;
  if (!displayedSurfaces.length) {
    pdf.setFillColor('#ddd6d0');
    pdf.roundedRect(
      unit(margin),
      unit(203),
      unit(headerWidth),
      unit(7),
      2,
      2,
      'F'
    );
  } else {
    displayedSurfaces.forEach((surface, index) => {
      const width =
        index === displayedSurfaces.length - 1
          ? margin + headerWidth - surfaceX
          : (surface.meters / surfaceTotal) * headerWidth;
      pdf.setFillColor(surfaceColors[index]);
      pdf.rect(unit(surfaceX), unit(203), unit(width), unit(7), 'F');
      surfaceX += width;
    });
  }

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(unit(7));
  pdf.setTextColor('#3f3935');
  const surfaceText = displayedSurfaces.length
    ? displayedSurfaces
        .map(surface => `${surface.label} ${surface.percentage}%`)
        .join('  ·  ')
    : pdfText('noSurfaceData');
  pdf.text(surfaceText, unit(margin), unit(218), {
    baseline: 'top',
    maxWidth: unit(headerWidth),
  });

  const contentWidth = 410;
  const distanceColWidth = contentWidth * 0.25;
  const turnColWidth = contentWidth * 0.5;

  const drawEntry = async (i: number, x: number, y: number) => {
    const entry = project.entries[i];
    const previous = project.entries[i - 1];
    const next = project.entries[i + 1];
    const closeToPrevious =
      previous !== undefined && entry.distance - previous.distance <= 200;
    const closeToNext =
      next !== undefined && next.distance - entry.distance <= 200;

    // RoadbookPdfViewer reads these invisible markers to map an entry to its
    // PDF position for keyboard navigation and GPS auto-follow.
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(1);
    pdf.text(`#${i + 1}`, x + 1, y + 1, {
      baseline: 'top',
      renderingMode: 'invisible',
    });

    if (closeToPrevious) {
      pdf.setFillColor('#AAFB96');
      pdf.rect(
        unit(x),
        unit(y),
        unit(distanceColWidth),
        unit(entryHeight),
        'F'
      );
    }

    pdf.setDrawColor('#cccccc');
    pdf.setLineWidth(unit(1));
    pdf.rect(unit(x), unit(y), unit(contentWidth), unit(entryHeight), 'S');
    pdf.line(
      unit(x + distanceColWidth),
      unit(y),
      unit(x + distanceColWidth),
      unit(y + entryHeight)
    );
    pdf.line(
      unit(x + distanceColWidth + turnColWidth),
      unit(y),
      unit(x + distanceColWidth + turnColWidth),
      unit(y + entryHeight)
    );

    const km = (meters: number) =>
      (meters / 1000).toFixed(entry.openRally ? 3 : 1);
    const distance =
      entry.distance < 1000
        ? { value: Math.round(entry.distance).toString(), unit: 'm' }
        : { value: km(entry.distance), unit: 'km' };
    const distanceCenter = x + distanceColWidth / 2;
    pdf.setTextColor('#000000');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(unit(32));
    const textWidth = pdf.getTextWidth(distance.value);
    if (textWidth > distanceColWidth - 8)
      pdf.setFontSize((32 * (distanceColWidth - 8)) / textWidth);
    pdf.text(distance.value, unit(distanceCenter), unit(y + 15), {
      align: 'center',
      baseline: 'top',
    });
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(unit(14));
    pdf.text(distance.unit, unit(distanceCenter), unit(y + 50), {
      align: 'center',
      baseline: 'top',
    });

    pdf.setFillColor('#000000');
    pdf.rect(unit(x + 5), unit(y + entryHeight - 25), unit(30), unit(20), 'F');
    pdf.setTextColor('#ffffff');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(unit(10));
    pdf.text(String(i + 1), unit(x + 20), unit(y + entryHeight - 21), {
      align: 'center',
      baseline: 'top',
    });

    if (next) {
      const delta = next.distance - entry.distance;
      const deltaText = delta < 1000 ? Math.round(delta).toString() : km(delta);
      pdf.setTextColor('#000000');
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(unit(14));
      const deltaWidth = pdf.getTextWidth(deltaText);
      const availableWidth = closeToNext ? 32 : 54;
      if (deltaWidth > availableWidth)
        pdf.setFontSize((14 * availableWidth) / deltaWidth);
      pdf.text(
        deltaText,
        unit(x + distanceColWidth - 10),
        unit(y + entryHeight - 25),
        { align: 'right', baseline: 'top' }
      );
    }

    if (closeToNext) {
      const centerX = x + distanceColWidth / 2;
      const lineTop = y + entryHeight * 0.5 + 15;
      const lineBottom = y + entryHeight - 2;
      pdf.setDrawColor('#000000');
      pdf.setFillColor('#000000');
      pdf.setLineWidth(unit(1.5));
      pdf.line(unit(centerX), unit(lineTop), unit(centerX), unit(lineBottom));
      pdf.triangle(
        unit(centerX),
        unit(lineBottom),
        unit(centerX - 6),
        unit(lineBottom - 8),
        unit(centerX + 6),
        unit(lineBottom - 8),
        'F'
      );
    }

    const turnX = x + distanceColWidth;
    const infoX = turnX + turnColWidth;
    const parser = new DOMParser();
    const parseDrawing = (value: string) =>
      parser.parseFromString(safeSvg(value), 'image/svg+xml').documentElement;
    const paint = async (
      svg: Element,
      left: number,
      top: number,
      width: number,
      height: number
    ) => {
      svg.setAttribute('width', String(width));
      svg.setAttribute('height', String(height));
      if (entry.openRally) {
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        fitPdfMarkers(svg);
      }
      await pdf.svg(svg, {
        x: left,
        y: top,
        width,
        height,
        loadImages: /^data:image\/(png|jpeg);base64,/i,
      });
    };

    let headingHeight = 0;
    if (entry.openRally) {
      const { label, controls } = entry.openRally;
      const heading = [...controls, label === String(i + 1) ? '' : label]
        .filter(Boolean)
        .join('  ');
      if (heading) {
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(controls.length ? '#a31212' : '#191715');
        let size = 10;
        let lines: string[];
        do {
          pdf.setFontSize(size);
          lines = pdf.splitTextToSize(
            heading.replace(/\s+/g, ' '),
            turnColWidth - 12
          );
          headingHeight = size * 1.15 * lines.length;
          size--;
        } while (size >= 6 && headingHeight > 40);
        if (headingHeight > 48) {
          pdf.setFontSize(48 / (1.15 * lines.length));
          headingHeight = 48;
        }
        pdf.text(lines, turnX + 6, y + 4, { baseline: 'top' });
      }
    }
    const svg = parseDrawing(entry.svg);
    if (svg.childElementCount) {
      if (!entry.openRally && entry.rn2WaypointIndex === undefined)
        fitGeneratedTulip(svg, turnColWidth - 20, entryHeight - 20);
      await paint(
        svg,
        turnX + 10,
        y + headingHeight + 10,
        turnColWidth - 20,
        entryHeight - 20 - headingHeight
      );
    } else if (entry.openRally) {
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor('#666666');
      pdf.setFontSize(14);
      pdf.text(
        '-',
        turnX + turnColWidth / 2,
        y + (entryHeight + headingHeight) / 2,
        { align: 'center' }
      );
    }

    const notesSource = entry.notesSvg || entry.rn2NotesSvg;
    const notes = notesSource && parseDrawing(notesSource);
    const hasNotes = notes && notes.childElementCount > 0;
    const noteMatches =
      notes &&
      notes.textContent?.replace(/\s+/g, '') === entry.note.replace(/\s+/g, '');
    const text =
      !hasNotes || (entry.notesSvg && !noteMatches) ? entry.note : '';
    const height = entry.turn.bearing === undefined ? 93 : 72;
    let textHeight = 0;
    if (text) {
      pdf.setTextColor('#000000');
      pdf.setFont('helvetica', 'normal');
      const available = hasNotes ? height / 2 : height;
      let fontSize = 9;
      let lines: string[];
      do {
        pdf.setFontSize(--fontSize);
        lines = pdf.splitTextToSize(text.slice(0, 1000), 92);
      } while (fontSize > 6 && lines.length * fontSize * 1.15 > available);
      const limit = Math.floor(available / (fontSize * 1.15));
      if (lines.length > limit) {
        lines.length = limit;
        lines[limit - 1] = lines[limit - 1].slice(0, -3) + '...';
      }
      textHeight = lines.length * fontSize * 1.15;
      pdf.text(lines, infoX + 5, y + 5 + (hasNotes ? height - textHeight : 0), {
        baseline: 'top',
      });
    }
    if (notes && hasNotes)
      await paint(notes, infoX + 3, y + 3, 96, height - textHeight);
    if (
      entry.turn.bearing !== undefined &&
      Number.isFinite(entry.turn.bearing)
    ) {
      pdf.setFillColor('#000000');
      pdf.rect(
        unit(infoX),
        unit(y + entryHeight - 20),
        unit(50),
        unit(20),
        'F'
      );
      pdf.setTextColor('#ffffff');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(unit(7));
      pdf.text('CAP', unit(infoX + 3), unit(y + entryHeight - 16), {
        baseline: 'top',
      });
      pdf.setFontSize(unit(10));
      pdf.text(
        `${Math.round(entry.turn.bearing)}°`,
        unit(infoX + 22),
        unit(y + entryHeight - 16),
        { baseline: 'top' }
      );
    }
  };
  if (a5) {
    // Pagination: page one includes the header, followed by at most five entries.
    // Later pages use a compact header and contain at most five entries.
    let y = titleHeight;
    let pageNumber = 1;
    for (let i = 0; i < project.entries.length; i++) {
      if (y + entryHeight > pageHeight - 20) {
        pdf.addPage([pageWidth, pageHeight], 'portrait');
        pageNumber++;
        pdf.setDrawColor('#cccccc');
        pdf.setLineWidth(unit(1));
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(unit(11));
        pdf.setTextColor('#000000');
        pdf.text(project.name, unit(40), unit(30), {
          baseline: 'top',
          maxWidth: unit(280),
        });
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(unit(9));
        pdf.text(
          i18n.getFixedT(pdfLanguage, 'roadbook')('pdf.page', {
            page: pageNumber,
          }),
          unit(380),
          unit(30),
          {
            align: 'right',
            baseline: 'top',
          }
        );
        pdf.line(unit(40), unit(48), unit(380), unit(48));
        y = 60;
      }
      await drawEntry(i, 5, y);
      y += entryHeight;
    }
  } else if (screen) {
    // Keep the roll appearance in the app, but avoid one gigantic canvas.
    // Consecutive PDF pages are displayed without gaps by the viewer.
    let y = titleHeight;
    for (let i = 0; i < project.entries.length; i++) {
      if (y + entryHeight > pageHeight) {
        pdf.addPage([pageWidth, pageHeight], 'portrait');
        y = 0;
      }
      await drawEntry(i, 5, y);
      y += entryHeight;
    }
  } else {
    for (let i = 0; i < project.entries.length; i++)
      await drawEntry(i, 5, titleHeight + i * entryHeight);
  }
  return new Uint8Array(pdf.output('arraybuffer'));
}
export async function exportPdf(
  project: Project,
  mode: 'roll' | 'a5' = 'roll'
) {
  const fileName =
    mode === 'a5' ? `${project.name}.pdf` : `${project.name}-rolle.pdf`;
  await saveFile(fileName, [{ name: 'PDF', extensions: ['pdf'] }], () =>
    renderPdf(project, mode)
  );
}

export async function exportGeojson(project: Project) {
  if (!project.track) throw new Error('Zuerst die Route berechnen.');
  await saveFile(
    `${project.name}.geojson`,
    [{ name: 'GeoJSON', extensions: ['geojson'] }],
    async () => JSON.stringify(project.track)
  );
}
