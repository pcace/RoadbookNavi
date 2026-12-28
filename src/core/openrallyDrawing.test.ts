// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { rn2IconResolver } from '../rn2-icons';
import { importRn2 } from '../rn2';
import { fitPdfMarkers, openRallyDrawing, safeSvg } from './openrallyDrawing';

const png =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
const parse = (input: string) =>
  new DOMParser().parseFromString(openRallyDrawing(input), 'image/svg+xml')
    .documentElement;

describe('OpenRally drawings', () => {
  it('respects author coordinates and local arrow markers', () => {
    const svg =
      parse(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 4 120 50">
      <defs><marker id="arrow" markerWidth="6"><path d="M0 0 L10 10"/></marker></defs>
      <path d="M0 0 L40 40" style="fill:none;stroke:black" marker-end="url(#arrow)"/>
    </svg>`);
    expect(svg.getAttribute('viewBox')).toBe('-20 4 120 50');
    expect(svg.querySelector('marker')?.getAttribute('markerWidth')).toBe('6');
    expect(svg.querySelector('[marker-end]')?.getAttribute('stroke')).toBe(
      'black'
    );
    expect(svg.querySelector('[marker-end]')?.getAttribute('marker-end')).toBe(
      'url(#arrow)'
    );
  });
  it('compensates for PDF marker scaling without cropping the original viewport', () => {
    const svg = parse(`<svg viewBox="0 0 300 200">
      <defs><marker id="arrow" markerUnits="userSpaceOnUse" markerWidth="21" markerHeight="21"><path d="M0 0 L14 10.5 L0 21Z"/></marker></defs>
      <g stroke-width="7"><path d="M0 0 L40 40" marker-end="url(#arrow)"/></g>
    </svg>`);
    fitPdfMarkers(svg);
    const arrow = svg.querySelector('marker');
    expect(svg.getAttribute('viewBox')).toBe('0 0 300 200');
    expect(arrow?.getAttribute('viewBox')).toBe('0 0 21 21');
    expect(arrow?.getAttribute('markerWidth')).toBe('3');
    expect(arrow?.getAttribute('markerHeight')).toBe('3');
  });
  it('accepts SVG without xmlns and fills in a missing viewport', () => {
    const svg = parse(
      '<svg width="100px" height="70"><text>A &amp; B</text></svg>'
    );
    expect(svg.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(svg.getAttribute('viewBox')).toBe('0 0 100 70');
    expect(svg.textContent).toBe('A & B');
  });
  it.each([png, `<svg><img href="${png}"/></svg>`])(
    'wraps a bitmap as self-contained SVG',
    input => {
      const svg = parse(input);
      expect(svg.querySelector('image')?.getAttribute('href')).toBe(png);
      expect(svg.getAttribute('viewBox')).toBe('0 0 1 1');
      expect(
        parse(svg.outerHTML).querySelector('image')?.getAttribute('height')
      ).toBe('1');
    }
  );
  it('cleans editor-specific metadata from local RN2 graphics and ignores empty notes', () => {
    const svg = safeSvg(
      '<svg xmlns="http://www.w3.org/2000/svg"><metadata/><path class="cls-2" style="fill:red" d="M1 1L4 3"/></svg>'
    );
    expect(parse(svg).querySelector('path')?.getAttribute('fill')).toBe('red');
    expect(openRallyDrawing('<svg width="199" height="135"></svg>')).toBe('');
  });
  it('preserves local FIA glyphs and RN2 graphics in the interchange subset', async () => {
    const source = {
      route: {
        version: 4 as const,
        name: 'RN2',
        waypoints: [
          {
            waypointid: 0,
            lat: 50,
            lon: 10,
            show: true,
            tulip: {
              elements: [
                {
                  type: 'Track',
                  roadOut: { start: { x: 50, y: 50 }, end: { x: 10, y: -30 } },
                },
              ],
            },
            notes: {
              elements: [
                {
                  type: 'Icon',
                  name: '2 Danger',
                  x: 20,
                  y: 25,
                  width: 20,
                  height: 20,
                },
              ],
            },
          },
          { waypointid: 1, lat: 50, lon: 11, show: true },
        ],
      },
    };
    const resolver = await rn2IconResolver(source);
    const [entry] = importRn2(JSON.stringify(source), resolver).entries;
    expect(parse(safeSvg(entry.svg)).querySelector('path')).toBeTruthy();
    expect(
      parse(safeSvg(entry.rn2NotesSvg!)).querySelector('path,polygon')
    ).toBeTruthy();
  });
  it.each([
    '<svg><script>alert(1)</script></svg>',
    '<!DOCTYPE svg [<!ENTITY hi "hi">]><svg><text>&hi;</text></svg>',
    '<svg><rect onload="alert(1)"/></svg>',
    '<svg><use href="https://example.org/i"/></svg>',
    '<svg><image href="https://example.org/i.png"/></svg>',
    '<svg><text style="fill:url(https://example.org/)">!</text></svg>',
    '<svg><path stroke="u&#114;l(//host/i)"/></svg>',
    '<svg><g xmlns="http://www.w3.org/1999/xhtml"/></svg>',
    '<svg><rect style="fill: red; background: blue"/></svg>',
    '<svg viewBox="0 0 0 1"><path/></svg>',
    '<svg><path></svg>',
    '<svg>' + '<g>'.repeat(60) + '</g>'.repeat(60) + '</svg>',
    'data:image/svg+xml;base64,PHN2Zy8+',
    'data:image/png;base64,AAAA',
    'data:image/jpeg;base64,AAAA',
    png.replace('AAAAEAAAAB', 'AAQAAAAQAA'),
  ])('rejects invalid, external or unsupported drawings (%#)', input => {
    expect(() => openRallyDrawing(input)).toThrow();
  });
});
