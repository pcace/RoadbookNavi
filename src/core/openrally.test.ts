// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import '../ui/i18n';
import { newProject, validateProject } from '../model';
import { importRn2 } from '../rn2';
import { exportOpenRally, importOpenRally, isOpenRally } from './openrally';

const fixture = readFileSync('Documentation/openrally/route2.gpx', 'utf8');
const book = (
  extra = '',
  distance = '0.2'
) => `<gpx version="1.1" creator="test"
  xmlns="http://www.topografix.com/GPX/1/1" xmlns:rb="http://www.openrally.org/xmlschemas/GpxExtensions/v1.0.2">
  <metadata><extensions><rb:units>metric</rb:units></extensions></metadata>
  <wpt lat="0" lon="12"><extensions><rb:distance>0</rb:distance><rb:cap>0</rb:cap></extensions></wpt>
  <wpt lat="1" lon="0"><name>Finish</name><cmt>A &amp; B</cmt>
    <extensions><rb:distance>${distance}</rb:distance>${extra}</extensions></wpt></gpx>`;

describe('OpenRally project exchange', () => {
  it('imports the roadbook without routing and keeps its track, notes and headings', () => {
    const p = importOpenRally(fixture);
    expect(isOpenRally(fixture)).toBe(true);
    expect(p.track?.features[0].geometry.coordinates).toHaveLength(53);
    expect(p.openRally?.distance).toBe(1890);
    expect(p.entries.map(e => e.distance)).toEqual([
      0, 86, 966, 1143, 1327, 1890,
    ]);
    expect(p.entries.map(e => e.turn.bearing)).toEqual([
      248, 273, 167, 189, 107, 107,
    ]);
    expect(p.entries.every(e => e.svg.includes('marker'))).toBe(true);
    expect(p.entries[1].note).toBe('A & B');
    expect(p.entries[1].notesSvg).toContain('A &amp; B');
    expect(
      exportOpenRally(validateProject(JSON.parse(JSON.stringify(p))))
    ).toBe(fixture);
    p.name = 'Été & <Neige>';
    const renamed = exportOpenRally(p);
    expect(renamed.match(/Été &amp; &lt;Neige&gt;/g)).toHaveLength(2);
    expect(importOpenRally(renamed).name).toBe(p.name);
    expect(p.openRally?.original).toBe(fixture);
  });

  it('can omit the track even when it is the only source of the title', () => {
    const xml = fixture.replace('<name>RoadbookNavi Demo</name>', '');
    const p = importOpenRally(xml);
    const copy = importOpenRally(exportOpenRally(p, false));
    expect(copy.name).toBe('RoadbookNavi Demo');
    expect(copy.track).toBeNull();
    expect(p.openRally?.original).toBe(xml);
    expect(
      importOpenRally(exportOpenRally({ ...p, openRally: undefined }, false))
        .track
    ).toBeNull();
  });

  it('writes standalone metric GPX directly from entries, with optional altitude', () => {
    const p = importOpenRally(fixture);
    const original = p.track!.features[0].geometry.coordinates;
    original[1] = [1e-7, 0];
    const native = { ...p, name: 'Route <1> & route 2', openRally: undefined };
    native.entries[0].turn.bearing = 10.6;
    native.entries[1].turn.bearing = undefined;
    native.entries[2].note = 'Test ]]> & É';
    const xml = exportOpenRally(native);
    expect(xml).toContain('lon="0.0000001"');
    expect(xml).toContain('<![CDATA[<svg');
    expect(xml).not.toContain('rn2');
    const copy = importOpenRally(xml);
    expect(copy.name).toBe(native.name);
    expect(copy.entries[0].turn.bearing).toBe(11);
    expect(copy.entries[1].turn.bearing).toBeUndefined();
    expect(
      copy.entries.map(e => [e.distance, e.note, e.svg, e.notesSvg])
    ).toEqual(native.entries.map(e => [e.distance, e.note, e.svg, e.notesSvg]));
    expect(copy.track?.features[0].geometry.coordinates).toEqual(original);
    expect(copy.id).not.toBe(native.id);
    expect(
      importOpenRally(exportOpenRally({ ...native, track: null })).track
    ).toBeNull();
  });

  it('converts an RN2 book into visible rows and retains every track point', () => {
    const source = importRn2(
      JSON.stringify({
        route: {
          name: 'Example',
          version: 4,
          waypoints: [0, 1, 2].map(i => ({
            waypointid: i,
            lat: 50 + i / 100,
            lon: 8,
            show: i !== 1,
            tulip: { elements: [] },
            notes: { elements: [{ type: 'Text', text: 'Note', x: 10, y: 10 }] },
          })),
        },
      })
    );
    const result = importOpenRally(exportOpenRally(source));
    expect(result.entries).toHaveLength(2);
    expect(result.entries[0].notesSvg).toContain('Note');
    expect(result.track?.features[0].geometry.coordinates).toHaveLength(3);
  });

  it('recognizes control tags, preserves zero coordinates and distinguishes missing CAP', () => {
    const xml = book(
      '<rb:danger>3</rb:danger><rb:wps open="50" clear="10"/><rb:dz/><rb:speed>30</rb:speed>'
    );
    const p = importOpenRally(xml);
    expect(p.track).toBeNull();
    expect(p.entries[0].turn.bearing).toBe(0);
    expect(p.entries[1].turn.bearing).toBeUndefined();
    expect(p.entries[1].note).toBe('A & B');
    expect(p.entries[1].openRally?.controls).toEqual([
      '!!!',
      'WPS',
      'DZ',
      '30 km/h',
    ]);
    expect(p.openRally?.warnings).toHaveLength(2);
    expect(importOpenRally(exportOpenRally({ ...p, name: 'Rally' })).name).toBe(
      'Rally'
    );
  });

  it.each(['statue', 'statute'])(
    'reads %s miles without rewriting the source',
    unit => {
      const xml = book('<rb:dt time="600"/>', '1')
        .replace('metric', unit)
        .replace('v1.0.2', 'v1.0.3');
      const p = importOpenRally(xml);
      expect(p.entries[1].distance).toBeCloseTo(1609.344, 4);
      expect(p.entries[1].openRally?.controls).toEqual(['DT 600 s']);
      expect(exportOpenRally(p)).toBe(xml);
    }
  );

  it('displays transfer times and multiple control penalties without changing the source', () => {
    const xml = book(
      '<rb:dnz time="900"/><rb:penalty control="dn">15</rb:penalty><rb:penalty control="tc">25</rb:penalty>'
    ).replace('v1.0.2', 'v1.0.3');
    const p = importOpenRally(xml);
    expect(p.entries[1].openRally?.controls).toEqual([
      'DNZ 900 s',
      'DN +15 s',
      'TC +25 s',
    ]);
    expect(exportOpenRally(p)).toEqual(xml);
  });

  it('preserves metadata in other namespaces but does not use it as navigation data', () => {
    const xml = book('<distance xmlns="urn:other">0</distance>');
    const p = importOpenRally(xml);
    expect(p.entries[1].distance).toBe(200);
    expect(exportOpenRally({ ...p, name: 'New title' })).toContain('urn:other');
  });

  it.each([
    ['an embedded GPX route', book().replace('</gpx>', '<rte/></gpx>')],
    ['a single placeholder', book().replace('lat="1"', 'lat="0"')],
    ['hidden control', book('<rb:wpp show="false"/>')],
    [
      'mixed versions',
      book(
        '<next:dz xmlns:next="http://www.openrally.org/xmlschemas/GpxExtensions/v1.0.3"/>'
      ),
    ],
    ['bad XML', book().slice(10)],
    ['new version', book().replace('v1.0.2', 'v2.0.0')],
    ['unknown units', book().replace('metric', 'nautical')],
    ['missing units', book().replace('<rb:units>metric</rb:units>', '')],
    ['plain GPX', '<gpx version="1.1"/>'],
    ['DTD', '<!DOCTYPE gpx>' + book()],
    ['ambiguous distance', book('', '0')],
    ['non-number', book('', 'Infinity')],
    [
      'distance regression',
      book().replace('>0</rb:distance>', '>20</rb:distance>'),
    ],
    ['non-decimal', book('', '0x1')],
    ['reset', book('<rb:reset/>')],
    ['missing coordinate', book().replace('lat="1"', '')],
    ['outside bounds', book().replace('lat="1"', 'lat="-91"')],
    [
      'placeholder positions',
      book().replace('lat="1"', 'lat="0"').replace('lon="12"', 'lon="0"'),
    ],
    ['duplicate', book('<rb:distance>1</rb:distance>')],
    [
      'partial distance',
      book().replace('<rb:distance>', '<rb:distance partial="2">'),
    ],
    ['unknown control', book('<rb:unsupported/>')],
    ['invalid CAP', book('<rb:cap>361</rb:cap>')],
    ['danger level', book('<rb:danger>4</rb:danger>')],
    ['unsupported image', book('<rb:tulip href="other.svg"/>')],
    [
      'unsafe image',
      book('<rb:notes><![CDATA[<svg><script/></svg>]]></rb:notes>'),
    ],
    ['multiple segments', fixture.replace('<trkseg>', '<trkseg/><trkseg>')],
    ['invalid elevation', fixture.replace(/<ele>.*?<\/ele>/, '<ele>NaN</ele>')],
  ])('rejects %s', (_case, xml) => {
    expect(() => importOpenRally(xml)).toThrow();
  });

  it('refuses to write a track template as a roadbook', () => {
    expect(() => exportOpenRally(newProject())).toThrow();
    expect(isOpenRally('<gpx/>')).toBe(false);
  });
});
