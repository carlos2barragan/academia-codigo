// Código QR sin librerías: texto corto (hasta 106 bytes), versiones 1 a 5, corrección de errores L y máscara 0.
(() => {
  // Por versión: datos y corrección que caben (con nivel L hay un solo bloque hasta la 5).
  const VERSIONES = [[19, 7], [34, 10], [55, 15], [80, 20], [108, 26]];
  const EXP = [], LOG = [];
  for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x > 255) x ^= 0x11d; }
  const por = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);

  function correccion(datos, n) {
    let gen = [1];
    for (let i = 0; i < n; i++) {
      const sig = Array(gen.length + 1).fill(0);
      gen.forEach((g, j) => { sig[j] ^= g; sig[j + 1] ^= por(g, EXP[i]); });
      gen = sig;
    }
    const resto = [...datos, ...Array(n).fill(0)];
    for (let i = 0; i < datos.length; i++) {
      const f = resto[i];
      if (f) gen.forEach((g, j) => { resto[i + j] ^= por(g, f); });
    }
    return resto.slice(datos.length);
  }

  function matriz(texto) {
    const bytes = [...new TextEncoder().encode(texto)];
    const v = VERSIONES.findIndex(([d]) => bytes.length + 2 <= d);
    if (v < 0) throw new Error('Texto demasiado largo para el código QR');
    const [nDatos, nCorr] = VERSIONES[v];
    // Modo byte (0100), longitud, contenido, cierre y relleno.
    let bits = '0100' + bytes.length.toString(2).padStart(8, '0') + bytes.map((b) => b.toString(2).padStart(8, '0')).join('') + '0000';
    bits = bits.slice(0, nDatos * 8);
    const datos = (bits.match(/.{1,8}/g) || []).map((b) => parseInt(b.padEnd(8, '0'), 2));
    for (let i = 0; datos.length < nDatos; i++) datos.push(i % 2 ? 0x11 : 0xec);
    const flujo = [...datos, ...correccion(datos, nCorr)].map((b) => b.toString(2).padStart(8, '0')).join('');

    const n = 21 + v * 4;
    const m = Array.from({ length: n }, () => Array(n).fill(null)); // null = libre para datos
    const pon = (y, x, valor) => { if (y >= 0 && x >= 0 && y < n && x < n) m[y][x] = Boolean(valor); };
    for (const [cy, cx] of [[3, 3], [3, n - 4], [n - 4, 3]]) {
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dy), Math.abs(dx)); pon(cy + dy, cx + dx, d !== 2 && d !== 4); }
    }
    if (v) for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) pon(n - 7 + dy, n - 7 + dx, Math.max(Math.abs(dy), Math.abs(dx)) !== 1);
    for (let i = 8; i < n - 8; i++) { pon(6, i, i % 2 === 0); pon(i, 6, i % 2 === 0); }
    // Formato: nivel L (01) y máscara 0, con su propia corrección.
    let resto = 0b01000 << 10;
    for (let i = 14; i >= 10; i--) if (resto >> i & 1) resto ^= 0x537 << (i - 10);
    const formato = ((0b01000 << 10) | resto) ^ 0x5412;
    for (let i = 0; i < 15; i++) {
      const b = formato >> i & 1;
      if (i < 6) pon(i, 8, b); else if (i < 8) pon(i + 1, 8, b); else pon(n - 15 + i, 8, b);
      if (i < 8) pon(8, n - 1 - i, b); else if (i === 8) pon(8, 7, b); else pon(8, 14 - i, b);
    }
    pon(n - 8, 8, 1);
    // Los datos suben y bajan en columnas de dos, de derecha a izquierda.
    let k = 0, sube = true;
    for (let x = n - 1; x > 0; x -= 2) {
      if (x === 6) x--;
      for (let i = 0; i < n; i++) {
        const y = sube ? n - 1 - i : i;
        for (const c of [x, x - 1]) if (m[y][c] === null) m[y][c] = (flujo[k++] === '1') !== ((y + c) % 2 === 0);
      }
      sube = !sube;
    }
    return m;
  }

  function svg(texto) {
    const m = matriz(texto), lado = m.length + 8; // 4 módulos de margen, como pide el estándar
    const camino = m.flatMap((fila, y) => fila.map((v, x) => (v ? `M${x + 4} ${y + 4}h1v1h-1z` : ''))).join('');
    return `<svg viewBox="0 0 ${lado} ${lado}" role="img" aria-label="Código QR con la dirección de Forja" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${lado}v${lado}H0z"/><path fill="#000" d="${camino}"/></svg>`;
  }

  if (typeof module !== 'undefined') module.exports = { matriz, svg };
  else window.codigoQr = svg;
})();
