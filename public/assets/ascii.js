// Shared by the ASCII scene and the preview in setup.html.
// Turns a picture into a grid of brightness + colour, tuned so faces stay readable.
function asciiGrid(img, cols, rows, bw) {
  const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true })
  c.width = cols; c.height = rows; x.imageSmoothingQuality = 'high'
  // shrink in steps, one big jump loses the eyes and mouth
  let s = img, w = img.width, h = img.height
  while (w > cols * 2.5 && h > rows * 2.5) { const t = document.createElement('canvas'); w = t.width = Math.round(w / 2); h = t.height = Math.round(h / 2); t.getContext('2d').drawImage(s, 0, 0, w, h); s = t }
  x.drawImage(s, 0, 0, cols, rows)
  const d = x.getImageData(0, 0, cols, rows).data, n = cols * rows, lum = new Float32Array(n), rgb = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) { for (let j = 0; j < 3; j++) rgb[i * 3 + j] = d[i * 4 + j] / 255; lum[i] = 0.3 * rgb[i * 3] + 0.59 * rgb[i * 3 + 1] + 0.11 * rgb[i * 3 + 2] }
  // stretch the contrast between the darkest and brightest few percent
  const o = Float32Array.from(lum).sort(), lo = o[Math.floor(n * 0.02)], hi = Math.max(lo + 0.15, o[Math.floor(n * 0.995)])
  // bright skin would turn into one flat block of heavy letters: bend the curve so the middle of the subject sits in the middle of the ramp
  let first = 0; while (first < n * 0.6 && o[first] < 0.06) first++
  const mid = Math.min(0.95, Math.max(0.05, (o[Math.floor((first + n) / 2)] - lo) / (hi - lo))), gam = Math.min(2.2, Math.max(0.85, Math.log(0.56) / Math.log(mid)))
  for (let i = 0; i < n; i++) lum[i] = Math.min(1, Math.max(0, (lum[i] - lo) / (hi - lo))) ** gam
  // local contrast: lifts eyes, lips and hair out of flat areas
  const R = Math.max(2, Math.round(cols / 14)), blur = (a) => {
    const b = new Float32Array(n), e = new Float32Array(n)
    for (let y = 0; y < rows; y++) for (let i = 0; i < cols; i++) { let q = 0, m = 0; for (let k = -R; k <= R; k++) { const z = i + k; if (z >= 0 && z < cols) { q += a[y * cols + z]; m++ } } b[y * cols + i] = q / m }
    for (let y = 0; y < rows; y++) for (let i = 0; i < cols; i++) { let q = 0, m = 0; for (let k = -R; k <= R; k++) { const z = y + k; if (z >= 0 && z < rows) { q += b[z * cols + i]; m++ } } e[y * cols + i] = q / m }
    return e
  }
  const bl = blur(lum), out = new Float32Array(n)
  for (let y = 0; y < rows; y++) for (let i = 0; i < cols; i++) {
    const k = y * cols + i, u = (i + 0.5) / cols * 2 - 1, v = (y + 0.5) / rows * 2 - 1
    const edge = Math.min(1, Math.max(0, (1.12 - Math.pow(Math.pow(Math.abs(u), 2.7) + Math.pow(Math.abs(v), 2.7), 1 / 2.7)) / 0.42))
    // black and white: keep the whole rectangle, harder contrast, like a newspaper print
    if (bw) { const q = Math.min(1, Math.max(0, lum[k] + 0.55 * (lum[k] - bl[k]))); out[k] = 0.35 * q + 0.65 * q * q * (3 - 2 * q); continue }
    out[k] = Math.min(1, Math.max(0, lum[k] + 0.38 * (lum[k] - bl[k]))) * edge * edge * (3 - 2 * edge)
  }
  return { cols, rows, lum: out, rgb }
}
// characters ordered by how much ink they really have in this font
function asciiRamp(font) {
  const S = " .`':,-~;=+*ixzocvsuneaXZO#%&8B@MW$0", c = document.createElement('canvas'); c.width = c.height = 48
  const x = c.getContext('2d', { willReadFrequently: true }); x.font = '700 40px ' + font; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillStyle = '#fff'
  return [...S].map((ch) => { x.clearRect(0, 0, 48, 48); x.fillText(ch, 24, 25); const d = x.getImageData(0, 0, 48, 48).data; let q = 0; for (let i = 3; i < d.length; i += 4) q += d[i]; return [ch, q] }).sort((a, b) => a[1] - b[1]).map((a) => a[0])
}
// no photo yet: a heart, so the scene still works
function asciiHeart() {
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 800; c.height = 1000; x.fillStyle = '#12060c'; x.fillRect(0, 0, 800, 1000)
  const g = x.createRadialGradient(320, 380, 20, 400, 500, 420); g.addColorStop(0, '#ffe3ea'); g.addColorStop(0.35, '#ff6f98'); g.addColorStop(1, '#8a1238'); x.fillStyle = g; x.beginPath()
  for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2; x.lineTo(400 + 19 * 16 * Math.sin(a) ** 3, 480 - 19 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))) }
  x.fill(); return c
}
