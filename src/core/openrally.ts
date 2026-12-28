import {
  MAX_OPEN_RALLY_BYTES,
  newProject,
  validPoint,
  validateProject,
  type Entry,
  type Project,
} from '../model';
import i18n from 'i18next';
import { calculateDistance } from './geo';
import { openRallyDrawing } from './openrallyDrawing';
import type { TrackCoordinate } from './types';

const GPX = 'http://www.topografix.com/GPX/1/1';
const BASE = 'http://www.openrally.org/xmlschemas/GpxExtensions/';
const RELEASE = BASE + 'v1.0.2';
const compatible = new Set([
  BASE + 'v1.0.0',
  BASE + 'v1.0.1',
  RELEASE,
  BASE + 'v1.0.3',
]);
const translate = i18n.getFixedT(null, 'openRally');

function fail(reason: string): never {
  throw new Error(translate(reason));
}
function field(name: string): never {
  throw new Error(translate('field', { field: name.slice(0, 60) }));
}

function atRow<T>(index: number, read: () => T): T {
  try {
    return read();
  } catch (e) {
    throw new Error(
      translate('entry', { row: index + 1, reason: (e as Error).message })
    );
  }
}

function limit(text: string) {
  if (
    text.length > MAX_OPEN_RALLY_BYTES ||
    new TextEncoder().encode(text).length > MAX_OPEN_RALLY_BYTES
  )
    fail('large');
  return text;
}

// Only a hint for choosing the import path. The parser checks actual namespace URIs.
export function isOpenRally(text: string) {
  return /xmlns(?::[\w.-]+)?\s*=\s*["']https?:\/\/(?:www\.)?openrally\.org\/xmlschemas\/GpxExtensions\//i.test(
    text
  );
}

function parse(text: string) {
  limit(text);
  if (/<!DOCTYPE|<!ENTITY|<\?(?!xml\s)/i.test(text)) fail('xml');
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  const root = doc.documentElement;
  if (
    root.namespaceURI !== GPX ||
    root.localName !== 'gpx' ||
    root.getAttribute('version') !== '1.1' ||
    doc.getElementsByTagName('parsererror').length
  )
    fail('xml');
  return root;
}

function children(parent: Element, name: string) {
  return Array.from(parent.children).filter(
    el => el.namespaceURI === GPX && el.localName === name
  );
}
function child(parent: Element, name: string): Element | undefined {
  const [first, duplicate] = children(parent, name);
  if (duplicate) field(name);
  return first;
}
function value(el?: Element) {
  if (el?.childElementCount) field(el.localName);
  return el?.textContent?.trim() || '';
}

function decimal(text: string | null) {
  return text &&
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text) &&
    Number.isFinite(Number(text))
    ? Number(text)
    : NaN;
}

function checkPosition(lat: number, lon: number, waypoint: boolean) {
  if (
    !validPoint({ lat, lon }) ||
    lon === 180 ||
    (waypoint && lat === 0 && lon === 0)
  )
    fail('position');
}

function position(el: Element): TrackCoordinate {
  const lat = decimal(el.getAttribute('lat'));
  const lon = decimal(el.getAttribute('lon'));
  checkPosition(lat, lon, el.localName === 'wpt');
  const ele = child(el, 'ele');
  if (!ele) return [lon, lat];
  const altitude = decimal(value(ele));
  if (!Number.isFinite(altitude)) field('ele');
  return [lon, lat, altitude];
}

function readTrack(root: Element): Project['track'] {
  const tracks = children(root, 'trk');
  if (tracks.length > 1 || children(root, 'rte').length) fail('track');
  if (!tracks.length) return null;
  const segments = children(tracks[0], 'trkseg');
  if (segments.length !== 1) fail('track');
  const points = children(segments[0], 'trkpt');
  if (points.length < 2 || points.length > 1_000_000) fail('track');
  const coordinates = points.map(position);
  let length = 0;
  for (let i = 1; i < coordinates.length; i++) {
    const [lon, lat] = coordinates[i - 1],
      [x, y] = coordinates[i];
    length += calculateDistance(lat, lon, y, x);
  }
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: {
          'track-length': length,
          'filtered ascend': 0,
          'plain-ascend': 0,
          'total-time': 0,
          'total-energy': 0,
          creator: 'OpenRally',
          messages: [],
        },
        geometry: { type: 'LineString', coordinates },
      },
    ],
  };
}

function drawing(source: string) {
  if (!source) return '';
  try {
    return openRallyDrawing(source);
  } catch {
    return fail('drawing');
  }
}

const markers = new Set(
  `dss ass dz fz wpm wpe wps wpc wpv wpp wpn checkpoint fn fuel medical helicopter
   police fire spectators media dt ft dn dnz dtz newnote modif regroup_in regroup_out
   service_in service_out tfz_in tfz_out flexi_service_in flexi_service_out
   parc_ferme_in parc_ferme_out technical_zone_in technical_zone_out`.split(
    /\s+/
  )
);

// Controls are visible instructions. They never trigger scoring, timing or alarms.
function control(el: Element, metric: boolean) {
  const key = el.localName,
    content = value(el);
  const number = decimal(content);
  for (const attr of ['open', 'clear', 'time', 'allowed']) {
    if (!el.hasAttribute(attr)) continue;
    const n = decimal(el.getAttribute(attr));
    if (
      !Number.isSafeInteger(n) ||
      n < (attr === 'open' || attr === 'clear' ? 1 : 0)
    )
      field(key);
  }
  if (key === 'danger' && /^[123]$/.test(content)) return '!'.repeat(number);
  if (key === 'speed' && Number.isSafeInteger(number) && number > 0)
    return content + (metric ? ' km/h' : ' mph');
  if (key === 'stop' || key === 'neutralization') {
    if (key === 'stop' && !content) return 'STOP';
    if (!Number.isSafeInteger(number) || number < 0) field(key);
    return key.toUpperCase() + ' ' + content + ' s';
  }
  if (key === 'timecontrol')
    return (
      'TC' +
      (el.hasAttribute('allowed')
        ? ' ' + el.getAttribute('allowed') + ' min'
        : '')
    );
  if (key === 'show_coordinates' && !content) return 'GPS';
  if (
    key === 'penalty' &&
    /^[a-z]+$/.test(el.getAttribute('control') || '') &&
    Number.isSafeInteger(number) &&
    number >= 0
  )
    return el.getAttribute('control')!.toUpperCase() + ' +' + content + ' s';
  if (
    key === 'wpp' &&
    el.hasAttribute('show') &&
    !['true', '1'].includes(el.getAttribute('show')!)
  )
    field('wpp/@show');
  if (key === 'outofsequence' && /^[1-9]\d*(,[1-9]\d*)*$/.test(content))
    return 'OUT OF SEQUENCE ' + content;
  if (!markers.has(key)) return field(key);
  const name = el.getAttribute('name') || content;
  const time = el.getAttribute('time');
  return [key.toUpperCase(), name, time && time + ' s']
    .filter(Boolean)
    .join(' ');
}

export function importOpenRally(text: string): Project {
  const root = parse(text);
  const metadata = child(root, 'metadata');
  if (!metadata) fail('units');
  const warnings = new Set<string>();
  const namespaces = new Set<string>();
  for (const element of root.getElementsByTagName('*')) {
    if (element.namespaceURI?.startsWith(BASE)) {
      namespaces.add(element.namespaceURI);
      const parent = element.parentElement;
      if (
        parent?.namespaceURI !== GPX ||
        parent.localName !== 'extensions' ||
        parent.parentElement?.namespaceURI !== GPX ||
        parent.parentElement?.parentElement !== root ||
        !['metadata', 'wpt'].includes(parent.parentElement.localName)
      )
        field(element.localName);
    }
  }
  const [ns] = namespaces;
  if (namespaces.size !== 1 || !compatible.has(ns)) fail('version');
  function extensions(parent: Element) {
    const ext = child(parent, 'extensions');
    const fields = new Map<string, Element>();
    for (const el of ext?.children || []) {
      if (el.namespaceURI !== ns) {
        warnings.add(translate('metadata'));
        continue;
      }
      // A draft distance attribute can change which reading is authoritative.
      if (
        el.localName === 'distance' &&
        Array.from(el.attributes).some(a => !a.namespaceURI)
      )
        field('distance');
      // A point can carry a separate penalty for each control.
      const key =
        el.localName === 'penalty'
          ? 'penalty.' + el.getAttribute('control')
          : el.localName;
      if (fields.has(key)) field(key);
      fields.set(key, el);
    }
    return fields;
  }

  const meta = extensions(metadata);
  const units = value(meta.get('units'));
  const metric = units === 'metric';
  if (!metric) {
    if (units !== 'statute' && units !== 'statue') fail('units');
    warnings.add(translate('statute'));
  }
  const meters = (el?: Element) => {
    const distance = decimal(value(el)) * (metric ? 1000 : 1609.344);
    if (
      !Number.isFinite(distance) ||
      distance < 0 ||
      distance > Number.MAX_SAFE_INTEGER
    )
      fail('distance');
    return distance;
  };
  if (meta.has('format') && value(meta.get('format')) !== 'cross_country')
    field('format');
  for (const key of meta.keys()) {
    if (['distance', 'units', 'format'].includes(key)) continue;
    if (
      ![
        'wide',
        'stage_info',
        'fuel_range',
        'elevation_profile',
        'outofsequence_summary',
      ].includes(key)
    )
      field(key);
    warnings.add(translate('metadata'));
  }
  const trk = child(root, 'trk');
  const name =
    value(child(metadata, 'name')) ||
    (trk && value(child(trk, 'name'))) ||
    'OpenRally';
  if (name.length > 300) field('name');
  const points = children(root, 'wpt');
  if (!points.length) fail('empty');
  if (points.length > 20_000) fail('large');
  const positions = points.map((point, i) => atRow(i, () => position(point)));
  const target = (i: number) => ({
    longitude: positions[i][0],
    latitude: positions[i][1],
  });
  let previous = -1;
  let missing = 0;
  const entries = points.map((point, i) =>
    atRow(i, (): Entry => {
      const fields = extensions(point);
      const distance = meters(fields.get('distance'));

      if (distance <= previous || fields.has('reset')) fail('distance');
      previous = distance;
      const cap = fields.get('cap');
      const bearing = cap ? decimal(value(cap)) : undefined;
      if (
        bearing !== undefined &&
        (!Number.isInteger(bearing) || bearing < 0 || bearing > 360)
      )
        field('cap');
      const readDrawing = (el?: Element) => {
        if (!el) return '';
        if (el.hasAttribute('href') || !value(el)) fail('drawing');
        return drawing(value(el));
      };
      const svg = readDrawing(fields.get('tulip'));
      const notesSvg = readDrawing(fields.get('notes'));
      if (!svg) missing++;
      const controls: string[] = [];
      for (const [key, el] of fields) {
        if (['distance', 'tulip', 'notes', 'cap'].includes(key)) continue;
        controls.push(control(el, metric));
      }
      if (controls.length) warnings.add(translate('controls'));
      const label = value(child(point, 'name'));
      const note = value(child(point, 'desc')) || value(child(point, 'cmt'));
      if (label.length > 100 || controls.join(' ').length > 150) field('wpt');
      if (note.length > (notesSvg ? 100 : 200) || note.split('\n').length > 5)
        warnings.add(translate('longNote'));
      return {
        distance,
        svg,
        note,
        notesSvg: notesSvg || undefined,
        openRally: { label, controls },
        turn: {
          id: crypto.randomUUID(),
          instruction: note || label || controls.join(' '),
          angle: 0,
          distanceFromStart: distance,
          bearing,
          points: [
            {
              ...target(i),
              prevPoint: target(Math.max(i - 1, 0)),
              nextPoint: target(Math.min(i + 1, points.length - 1)),
              elevation: positions[i][2] ?? 0,
              distance: 0,
              totalDistance: distance,
              time: 0,
              wayTags: '',
              nodeTags: '',
            },
          ],
        },
      };
    })
  );
  if (missing) warnings.add(translate('missing', { count: missing }));
  const distance = meta.has('distance')
    ? meters(meta.get('distance'))
    : previous;
  if (distance < previous) fail('distance');
  return validateProject({
    ...newProject('OpenRally'),
    name,
    entries,
    track: readTrack(root),
    openRally: { original: text, distance, warnings: [...warnings] },
  });
}

function append(parent: Element, name: string, text?: string, rally = false) {
  const node = parent.ownerDocument.createElementNS(
    rally ? RELEASE : GPX,
    rally ? 'or:' + name : name
  );
  if (text !== undefined) node.textContent = text;
  parent.append(node);
  return node;
}

function serialize(root: Element) {
  const xml = new XMLSerializer().serializeToString(root);
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/.test(xml))
    fail('xml');
  return limit('<?xml version="1.0" encoding="UTF-8"?>\n' + xml);
}

// Imported books are read-only apart from their title. Keep all source fields,
// units, drawing data, namespaces and track precision even after a rename.
function reexport(original: string, name: string, includeTrack: boolean) {
  const root = parse(original);
  const metadata = child(root, 'metadata');
  if (!metadata) fail('xml');
  const old = child(metadata, 'name');
  const previousName = value(old);
  const track = child(root, 'trk');
  const title = track && child(track, 'name');
  const rename = (previousName || value(title) || 'OpenRally') !== name;
  if (!rename && (includeTrack || !track)) return original;
  if (!includeTrack) track?.remove();
  if (rename || (!includeTrack && !previousName && title)) {
    if (old) old.textContent = name;
    else metadata.prepend(append(metadata, 'name', name));
    if (title && (!previousName || value(title) === previousName))
      title.textContent = name;
  }
  return serialize(root);
}

function coordinate(node: Element, lat: number, lon: number) {
  checkPosition(lat, lon, node.localName === 'wpt');
  node.setAttribute('lat', plain(lat));
  node.setAttribute('lon', plain(lon));
}

// GPX and OpenRally use XML decimals, which cannot contain an exponent.
function plain(n: number) {
  if (!Number.isFinite(n) || Math.abs(n) >= 1e21) fail('xml');
  return /e/i.test(String(n))
    ? n.toFixed(18).replace(/0+$/, '').replace(/\.$/, '')
    : String(n);
}

export function exportOpenRally(project: Project, includeTrack = true): string {
  if (project.openRally)
    return reexport(project.openRally.original, project.name, includeTrack);
  if (!project.entries.length) fail('empty');
  if (project.entries.length > 20000) fail('large');
  const root = document.implementation.createDocument(
    GPX,
    'gpx'
  ).documentElement;
  root.setAttributeNS('http://www.w3.org/2000/xmlns/', 'xmlns:or', RELEASE);
  root.setAttribute('version', '1.1');
  root.setAttribute('creator', 'RoadbookNavi');
  const metadata = append(root, 'metadata');
  append(metadata, 'name', project.name);
  const meta = append(metadata, 'extensions');
  append(meta, 'units', 'metric', true);
  const km = (distance: number) => plain(distance / 1000);
  append(meta, 'distance', km(project.entries.at(-1)!.distance), true);
  let previous = -1;
  project.entries.forEach((entry, i) =>
    atRow(i, () => {
      if (
        !Number.isFinite(entry.distance) ||
        entry.distance < 0 ||
        entry.distance <= previous
      )
        fail('distance');
      previous = entry.distance;
      const point = append(root, 'wpt');
      const { latitude, longitude } = entry.turn.points[0];
      coordinate(point, latitude, longitude);
      append(point, 'name', String(i + 1));
      if (entry.note) append(point, 'desc', entry.note);
      const ext = append(point, 'extensions');
      append(ext, 'distance', km(entry.distance), true);
      const cap = entry.turn.bearing;
      if (cap !== undefined) {
        if (!Number.isFinite(cap) || cap < 0 || cap > 360) field('cap');
        append(ext, 'cap', String(Math.round(cap)), true);
      }
      const addDrawing = (name: string, source?: string) => {
        const svg = source && drawing(source);
        if (svg)
          append(ext, name, undefined, true).append(
            root.ownerDocument.createCDATASection(svg)
          );
      };
      addDrawing('tulip', entry.svg);
      addDrawing('notes', entry.notesSvg || entry.rn2NotesSvg);
    })
  );
  if (includeTrack && project.track) {
    if (project.track.features.length !== 1) fail('track');
    const coords = project.track.features[0].geometry.coordinates;
    if (coords.length < 2 || coords.length > 1_000_000) fail('track');
    const track = append(root, 'trk');
    append(track, 'name', project.name);
    const seg = append(track, 'trkseg');
    for (const [lon, lat, ele] of coords) {
      const point = append(seg, 'trkpt');
      coordinate(point, lat, lon);
      if (ele !== undefined) append(point, 'ele', plain(ele));
    }
  }
  return serialize(root);
}
