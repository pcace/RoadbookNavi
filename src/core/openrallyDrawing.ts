const svgNamespace = 'http://www.w3.org/2000/svg';
const elements = new Set(
  `svg g path rect circle ellipse line polyline polygon defs marker text tspan
   image linearGradient radialGradient stop clipPath mask title desc`.split(
    /\s+/
  )
);
const presentation = new Set(
  `fill stroke stroke-width fill-rule fill-opacity stroke-opacity opacity
   stroke-linecap stroke-linejoin stroke-dasharray stroke-dashoffset stroke-miterlimit
   stop-color stop-opacity clip-path clip-rule mask color font-size font-family
   font-weight font-style text-anchor dominant-baseline alignment-baseline
   marker-start marker-mid marker-end visibility display`.split(/\s+/)
);
const attributes = new Set([
  ...presentation,
  ...`id xmlns xmlns:xlink xml:space version width height viewBox preserveAspectRatio
     transform x y x1 y1 x2 y2 rx ry r cx cy d points refX refY markerWidth
     markerHeight markerUnits orient dx dy rotate textLength lengthAdjust offset
     gradientUnits gradientTransform fx fy spreadMethod clipPathUnits maskUnits
     maskContentUnits aria-label role`.split(/\s+/),
]);

function invalid(): never {
  throw new Error('Invalid or unsupported OpenRally drawing');
}

// Bound decoded dimensions before handing a compressed image to the renderer.
function imageSize(uri: string) {
  const match = /^data:image\/(png|jpeg);base64,([a-z\d+/]+={0,2})$/i.exec(uri);
  if (!match) invalid();
  const bytes = atob(match[2]);
  const word = (offset: number) =>
    bytes.charCodeAt(offset) * 256 + bytes.charCodeAt(offset + 1);
  if (match[1].toLowerCase() === 'png') {
    if (
      !bytes.startsWith('\x89PNG\r\n\x1a\n\0\0\0\rIHDR') ||
      !bytes.includes('IDAT', 33) ||
      !bytes.endsWith('IEND\xaeB\x60\x82') ||
      word(16) ||
      word(20)
    )
      invalid();
    return [word(18), word(22)];
  }
  if (word(0) !== 0xffd8 || word(bytes.length - 2) !== 0xffd9) invalid();
  for (let i = 2; i + 8 < bytes.length;) {
    const marker = word(i);
    const length = word(i + 2);
    if (marker < 0xff00 || length < 2 || i + length + 2 > bytes.length)
      invalid();
    if (marker === 0xffc0 || marker === 0xffc1 || marker === 0xffc2)
      return [word(i + 7), word(i + 5)];
    i += length + 2;
  }
  invalid();
}

// Both formats use the same inert SVG subset. Local RN2 glyphs may also carry
// editor metadata. An interchange file must report unsupported content.
function drawing(value: string, strict: boolean): string {
  if (
    value.length > 2_000_000 ||
    /<!DOCTYPE|<!ENTITY|<\?(?!xml\s)/i.test(value)
  )
    invalid();
  let source = value.trim();
  if (strict && /^data:/i.test(source)) {
    if (!/^data:image\/(png|jpeg);base64,[a-z\d+/=]+$/i.test(source)) invalid();
    source = `<svg><image href="${source}"/></svg>`;
  }
  const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
  const root = doc.documentElement;
  if (root.localName !== 'svg' || root.prefix) invalid();
  // The upstream example uses a bare SVG and <img> for a wrapped bitmap.
  if (!root.namespaceURI) root.setAttribute('xmlns', svgNamespace);
  const wrapped = root.firstElementChild;
  if (
    wrapped?.localName === 'img' &&
    root.childElementCount === 1 &&
    wrapped.attributes.length === 1 &&
    wrapped.hasAttribute('href')
  ) {
    const image = doc.createElementNS(root.namespaceURI, 'image');
    image.setAttribute('href', wrapped.getAttribute('href')!);
    wrapped.replaceWith(image);
  }
  // A text-only SVG without a baseline otherwise paints above its viewport.
  if (
    wrapped?.localName === 'text' &&
    root.childElementCount === 1 &&
    !wrapped.hasAttribute('y') &&
    !root.hasAttribute('viewBox')
  )
    wrapped.setAttribute('y', '16');
  const nodes = doc.querySelectorAll('*');
  if (nodes.length > 8000) invalid();
  let pixels = 0;
  let rasterSize: number[] | undefined;
  for (let node of nodes) {
    if (
      (node.namespaceURI && node.namespaceURI !== svgNamespace) ||
      !elements.has(node.localName)
    ) {
      if (strict || node === root) invalid();
      node.remove();
      continue;
    }
    if (node.prefix) {
      // XMLSerializer may choose an SVG prefix on embedded Illustrator glyphs.
      const plain = doc.createElementNS(svgNamespace, node.localName);
      for (const attr of Array.from(node.attributes))
        plain.setAttributeNS(attr.namespaceURI, attr.name, attr.value);
      while (node.firstChild) plain.append(node.firstChild);
      node.replaceWith(plain);
      node = plain;
    }
    let depth = 0;
    for (let p = node.parentElement; p; p = p.parentElement)
      if (++depth > 48) invalid();

    for (const rule of (node.getAttribute('style') || '').split(';')) {
      if (!rule.trim()) continue;
      const [name, ...parts] = rule.split(':');
      if (presentation.has(name.trim()))
        node.setAttribute(name.trim(), parts.join(':').trim());
      else if (strict) invalid();
    }
    node.removeAttribute('style');
    if (node.localName === 'image') {
      const uri =
        node.getAttribute('href') || node.getAttribute('xlink:href') || '';
      if (
        strict &&
        node.hasAttribute('href') &&
        node.hasAttribute('xlink:href')
      )
        invalid();
      const [width, height] = imageSize(uri);
      pixels += width * height;
      if (!(width > 0 && height > 0 && pixels <= 4_000_000)) invalid();
      if (!node.hasAttribute('width'))
        node.setAttribute('width', String(width));
      if (!node.hasAttribute('height'))
        node.setAttribute('height', String(height));
      if (root.childElementCount === 1 && node.parentElement === root)
        rasterSize = [width, height];
      node.removeAttribute('xlink:href');
      node.setAttribute('href', uri);
    }
    for (const attr of Array.from(node.attributes)) {
      if (node.localName === 'image' && attr.name === 'href') continue;
      const local = /^url\(#[\w.-]+\)$/i.test(attr.value);
      if (
        !attributes.has(attr.name) ||
        /[\\]|\/\*|[\x00-\x1f]/.test(attr.value) ||
        (/url\s*\(/i.test(attr.value) && !local) ||
        (local && node.closest('marker,clipPath,mask'))
      ) {
        if (strict) invalid();
        node.removeAttribute(attr.name);
      }
    }
  }
  if (strict) {
    if (!root.childElementCount && root.textContent?.trim()) invalid();
    if (!root.childElementCount) return '';
    if (
      !Array.from(
        root.querySelectorAll(
          'path,line,rect,circle,ellipse,polyline,polygon,image,text'
        )
      ).some(el => !el.closest('defs,marker,mask,clipPath'))
    )
      invalid();
    const box = root.getAttribute('viewBox');
    const size = (name: string, fallback: number) => {
      const dimension = root.getAttribute(name);
      return dimension ? Number(dimension.replace(/px$/, '')) : fallback;
    };
    const bounds = box
      ? box
          .trim()
          .split(/[ ,\s]+/)
          .map(Number)
      : [
          0,
          0,
          size('width', rasterSize?.[0] ?? 300),
          size('height', rasterSize?.[1] ?? 150),
        ];
    if (
      bounds.length !== 4 ||
      !bounds.every(Number.isFinite) ||
      bounds[2] <= 0 ||
      bounds[3] <= 0
    )
      invalid();
    root.setAttribute('viewBox', bounds.join(' '));
  }
  const result = new XMLSerializer().serializeToString(root);
  if (result.length > 2_000_000 || result.includes(']]>')) invalid();
  return result;
}

export function openRallyDrawing(value: string): string {
  return drawing(value, true);
}

export function safeSvg(value: string): string {
  return drawing(value, false);
}

// svg2pdf 2.9 always scales an arrow by the path stroke, including SVGs that
// explicitly request fixed user-space units. Compensate on the PDF copy only.
export function fitPdfMarkers(svg: Element) {
  const markers = new Map<string, Element>();
  for (const marker of svg.querySelectorAll(
    'marker[markerUnits="userSpaceOnUse"]'
  )) {
    if (marker.id) markers.set(`url(#${marker.id})`, marker);
  }
  if (!markers.size) return;
  for (const target of svg.querySelectorAll(
    '[marker-start],[marker-mid],[marker-end]'
  )) {
    const stroke = parseFloat(
      target.closest('[stroke-width]')?.getAttribute('stroke-width') || '1'
    );
    if (!Number.isFinite(stroke) || stroke <= 0 || stroke === 1) continue;
    for (const attribute of ['marker-start', 'marker-mid', 'marker-end']) {
      const key = target.getAttribute(attribute);
      const marker = key && markers.get(key);
      if (!key || !marker) continue;
      const width = parseFloat(marker.getAttribute('markerWidth') || '3');
      const height = parseFloat(marker.getAttribute('markerHeight') || '3');
      if (!marker.hasAttribute('viewBox'))
        marker.setAttribute('viewBox', `0 0 ${width} ${height}`);
      marker.setAttribute('markerWidth', String(width / stroke));
      marker.setAttribute('markerHeight', String(height / stroke));
      markers.delete(key);
    }
  }
}
