// Logica di disegno portata 1:1 dal prototipo DC (Mathos.dc.html → metodi _*).
// Funzioni pure su un CanvasRenderingContext2D.

import type { FunctionExplorer, Riemann, VizState } from '../content/types'

type Ctx = CanvasRenderingContext2D
type Mapper = { X: (x: number) => number; Y: (y: number) => number }

export type Setup = { ctx: Ctx; w: number; h: number }

/** Imposta dimensioni HiDPI e ritorna ctx + dimensioni in CSS px. null se il canvas non è ancora misurabile. */
export function setupCanvas(cv: HTMLCanvasElement): Setup | null {
  const r = cv.getBoundingClientRect()
  if (r.width < 2 || r.height < 2) return null
  const dpr = window.devicePixelRatio || 1
  cv.width = r.width * dpr
  cv.height = r.height * dpr
  const ctx = cv.getContext('2d')!
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  return { ctx, w: r.width, h: r.height }
}

export function grid(ctx: Ctx, w: number, h: number, xmin: number, xmax: number, ymin: number, ymax: number): Mapper {
  const X = (x: number) => ((x - xmin) / (xmax - xmin)) * w
  const Y = (y: number) => h - ((y - ymin) / (ymax - ymin)) * h
  ctx.fillStyle = '#0b0d10'
  ctx.fillRect(0, 0, w, h)
  ctx.lineWidth = 1
  ctx.strokeStyle = 'rgba(255,255,255,.05)'
  ctx.beginPath()
  for (let x = Math.ceil(xmin); x <= xmax; x++) { ctx.moveTo(X(x), 0); ctx.lineTo(X(x), h) }
  for (let y = Math.ceil(ymin); y <= ymax; y++) { ctx.moveTo(0, Y(y)); ctx.lineTo(w, Y(y)) }
  ctx.stroke()
  ctx.strokeStyle = 'rgba(255,255,255,.22)'
  ctx.beginPath()
  ctx.moveTo(0, Y(0)); ctx.lineTo(w, Y(0))
  ctx.moveTo(X(0), 0); ctx.lineTo(X(0), h)
  ctx.stroke()
  return { X, Y }
}

export function plot(ctx: Ctx, m: Mapper, f: (x: number) => number, xmin: number, xmax: number, color: string, width = 2.5) {
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.lineJoin = 'round'
  ctx.beginPath()
  let started = false
  for (let px = 0; px <= 300; px++) {
    const x = xmin + ((xmax - xmin) * px) / 300
    const y = f(x)
    if (!isFinite(y)) { started = false; continue }
    const cx = m.X(x), cy = m.Y(y)
    if (!started) { ctx.moveTo(cx, cy); started = true } else ctx.lineTo(cx, cy)
  }
  ctx.stroke()
}

/** f(x)=x² con retta tangente in x0. `detailed` = vista lezione (drop-line + punto grosso); altrimenti mini dashboard. */
export function drawParabolaTangent(ctx: Ctx, w: number, h: number, x0: number, detailed = false) {
  const m = grid(ctx, w, h, -4, 4, -1, 9)
  plot(ctx, m, (x) => x * x, -4, 4, '#bff35e', detailed ? 3 : 2.5)
  const sl = 2 * x0
  const b = x0 * x0 - sl * x0
  ctx.strokeStyle = '#f0985c'
  ctx.lineWidth = detailed ? 2.5 : 2
  ctx.setLineDash([])
  ctx.beginPath()
  ctx.moveTo(m.X(-4), m.Y(sl * -4 + b))
  ctx.lineTo(m.X(4), m.Y(sl * 4 + b))
  ctx.stroke()
  if (detailed) {
    ctx.strokeStyle = 'rgba(240,152,92,.4)'
    ctx.lineWidth = 1
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo(m.X(x0), m.Y(x0 * x0))
    ctx.lineTo(m.X(x0), m.Y(0))
    ctx.stroke()
    ctx.setLineDash([])
    ctx.fillStyle = '#f0985c'
    ctx.beginPath(); ctx.arc(m.X(x0), m.Y(x0 * x0), 6, 0, 7); ctx.fill()
    ctx.fillStyle = '#0b0d10'
    ctx.beginPath(); ctx.arc(m.X(x0), m.Y(x0 * x0), 2.5, 0, 7); ctx.fill()
  } else {
    ctx.fillStyle = '#f0985c'
    ctx.beginPath(); ctx.arc(m.X(x0), m.Y(x0 * x0), 4.5, 0, 7); ctx.fill()
  }
}

export type PlayType = 'sin' | 'poly'

export function drawPlayground(ctx: Ctx, w: number, h: number, pType: PlayType, pa: number, pb: number, pc: number) {
  const f = pType === 'sin'
    ? (x: number) => pa * Math.sin(pb * x) + pc
    : (x: number) => pa * x * x + pb * x + pc
  const [xmin, xmax] = pType === 'sin' ? [-6, 6] : [-4, 4]
  const m = grid(ctx, w, h, xmin, xmax, -5, 5)
  plot(ctx, m, f, xmin, xmax, '#bff35e', 3)
}

export type SimType = 'neural' | 'chem'

export function drawSim(ctx: Ctx, w: number, h: number, type: SimType, t: number) {
  ctx.fillStyle = '#0b0d10'
  ctx.fillRect(0, 0, w, h)
  if (type === 'neural') drawNeural(ctx, w, h, t)
  else drawChem(ctx, w, h, t)
}

function drawNeural(ctx: Ctx, w: number, h: number, t: number) {
  const layers = [3, 5, 5, 2]
  const L = layers.length
  const padX = 72, padY = 44
  const colX = (i: number) => padX + ((w - 2 * padX) * i) / (L - 1)
  const P = layers.map((n, i) => {
    const a: { x: number; y: number }[] = []
    for (let j = 0; j < n; j++) {
      const y = n === 1 ? h / 2 : padY + ((h - 2 * padY) * j) / (n - 1)
      a.push({ x: colX(i), y })
    }
    return a
  })
  const seg = Math.min(L - 2, Math.floor(t * (L - 1)))
  const frac = t * (L - 1) - seg
  for (let i = 0; i < L - 1; i++) {
    for (const a of P[i]) for (const b of P[i + 1]) {
      ctx.strokeStyle = i < seg ? 'rgba(191,243,94,.22)' : 'rgba(255,255,255,.055)'
      ctx.lineWidth = 1
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
    }
  }
  if (seg < L - 1) {
    for (const a of P[seg]) for (const b of P[seg + 1]) {
      const px = a.x + (b.x - a.x) * frac
      const py = a.y + (b.y - a.y) * frac
      ctx.fillStyle = '#bff35e'
      ctx.beginPath(); ctx.arc(px, py, 3, 0, 7); ctx.fill()
    }
  }
  const colors = ['#5bc8f0', '#bff35e', '#bff35e', '#f0985c']
  for (let i = 0; i < L; i++) {
    const active = i <= seg || (i === seg + 1 && frac > 0.85)
    for (const nd of P[i]) {
      ctx.beginPath(); ctx.arc(nd.x, nd.y, 11, 0, 7)
      ctx.fillStyle = active ? colors[i] : '#161a20'; ctx.fill()
      ctx.lineWidth = 2
      ctx.strokeStyle = active ? colors[i] : 'rgba(255,255,255,.16)'; ctx.stroke()
      if (active) {
        ctx.fillStyle = '#0b0d10'
        ctx.beginPath(); ctx.arc(nd.x, nd.y, 4, 0, 7); ctx.fill()
      }
    }
  }
}

function drawChem(ctx: Ctx, w: number, h: number, t: number) {
  const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
  const lx = w * 0.26, wx = w * 0.74, wy1 = h * 0.34, wy2 = h * 0.66
  const atoms = [
    { c: '#e0564b', r: 16, t: 'O', s: [lx, h * 0.34], e: [wx, wy1], wn: 0 },
    { c: '#e0564b', r: 16, t: 'O', s: [lx, h * 0.66], e: [wx, wy2], wn: 1 },
    { c: '#cfd8e2', r: 10, t: 'H', s: [lx - 44, h * 0.14], e: [wx - 30, wy1 - 16], wn: 0 },
    { c: '#cfd8e2', r: 10, t: 'H', s: [lx + 44, h * 0.18], e: [wx - 30, wy1 + 16], wn: 0 },
    { c: '#cfd8e2', r: 10, t: 'H', s: [lx - 44, h * 0.86], e: [wx - 30, wy2 - 16], wn: 1 },
    { c: '#cfd8e2', r: 10, t: 'H', s: [lx + 44, h * 0.82], e: [wx - 30, wy2 + 16], wn: 1 },
  ]
  const pos = (a: typeof atoms[number]) => [a.s[0] + (a.e[0] - a.s[0]) * e, a.s[1] + (a.e[1] - a.s[1]) * e]
  const bond = Math.max(0, Math.min(1, (t - 0.55) / 0.4))
  if (bond > 0) {
    ctx.strokeStyle = 'rgba(207,216,226,' + 0.5 * bond + ')'
    ctx.lineWidth = 3
    const O = [atoms[0], atoms[1]]
    atoms.forEach((a) => {
      if (a.t === 'H') {
        const o = O[a.wn], p = pos(a), q = pos(o)
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke()
      }
    })
  }
  // freccia di reazione
  ctx.strokeStyle = 'rgba(255,255,255,.18)'
  ctx.lineWidth = 2
  ctx.beginPath(); ctx.moveTo(w * 0.46, h / 2); ctx.lineTo(w * 0.54, h / 2); ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(w * 0.54, h / 2); ctx.lineTo(w * 0.525, h / 2 - 5); ctx.lineTo(w * 0.525, h / 2 + 5); ctx.closePath()
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill()
  atoms.forEach((a) => {
    const p = pos(a)
    ctx.beginPath(); ctx.arc(p[0], p[1], a.r, 0, 7); ctx.fillStyle = a.c; ctx.fill()
    ctx.fillStyle = a.t === 'O' ? '#fff' : '#0b0d10'
    ctx.font = '600 ' + (a.r - 2) + 'px JetBrains Mono, monospace'
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(a.t, p[0], p[1] + 0.5)
  })
}

// ---------------------------------------------------------------------------
// Widget viz F2: drawExplorer (function-explorer) e drawRiemann (riemann).
// Funzioni pure: spec dai dati + state live degli slider.
// ---------------------------------------------------------------------------

const dash = (ctx: Ctx, on: boolean) => ctx.setLineDash(on ? [4, 4] : [])

/** Derivata numerica centrata, fallback quando spec.df manca. */
function numDeriv(f: (x: number) => number, x: number, h = 1e-4) {
  return (f(x + h) - f(x - h)) / (2 * h)
}

export function drawExplorer(ctx: Ctx, w: number, h: number, spec: FunctionExplorer, st: VizState) {
  const [xmin, xmax] = spec.domain
  const [ymin, ymax] = spec.range
  const m = grid(ctx, w, h, xmin, xmax, ymin, ymax)

  // asintoti (sotto la curva)
  if (spec.asymptotes) {
    ctx.strokeStyle = 'rgba(255,255,255,.28)'
    ctx.lineWidth = 1.5
    dash(ctx, true)
    for (const vx of spec.asymptotes.vertical ?? []) { ctx.beginPath(); ctx.moveTo(m.X(vx), 0); ctx.lineTo(m.X(vx), h); ctx.stroke() }
    for (const hy of spec.asymptotes.horizontal ?? []) { ctx.beginPath(); ctx.moveTo(0, m.Y(hy)); ctx.lineTo(w, m.Y(hy)); ctx.stroke() }
    dash(ctx, false)
  }

  plot(ctx, m, spec.f, xmin, xmax, '#bff35e', 3)

  const show = spec.show ?? []
  const slope = (x: number) => (spec.df ? spec.df(x) : numDeriv(spec.f, x))
  const x0 = st.x0 ?? (xmin + xmax) / 2

  if (show.includes('secant')) {
    const hh = st.h ?? 1
    const p1 = spec.f(x0), p2 = spec.f(x0 + hh)
    const sl = (p2 - p1) / (hh || 1e-9)
    const b = p1 - sl * x0
    ctx.strokeStyle = '#5bc8f0'; ctx.lineWidth = 2; dash(ctx, false)
    ctx.beginPath(); ctx.moveTo(m.X(xmin), m.Y(sl * xmin + b)); ctx.lineTo(m.X(xmax), m.Y(sl * xmax + b)); ctx.stroke()
    for (const [px, py] of [[x0, p1], [x0 + hh, p2]] as const) {
      ctx.fillStyle = '#5bc8f0'; ctx.beginPath(); ctx.arc(m.X(px), m.Y(py), 5, 0, 7); ctx.fill()
    }
  }

  if (show.includes('tangent')) {
    const sl = slope(x0)
    const y0 = spec.f(x0)
    const b = y0 - sl * x0
    ctx.strokeStyle = '#f0985c'; ctx.lineWidth = 2.5; dash(ctx, false)
    ctx.beginPath(); ctx.moveTo(m.X(xmin), m.Y(sl * xmin + b)); ctx.lineTo(m.X(xmax), m.Y(sl * xmax + b)); ctx.stroke()
    if (show.includes('dropline')) {
      ctx.strokeStyle = 'rgba(240,152,92,.4)'; ctx.lineWidth = 1; dash(ctx, true)
      ctx.beginPath(); ctx.moveTo(m.X(x0), m.Y(y0)); ctx.lineTo(m.X(x0), m.Y(0)); ctx.stroke(); dash(ctx, false)
    }
    ctx.fillStyle = '#f0985c'; ctx.beginPath(); ctx.arc(m.X(x0), m.Y(y0), 6, 0, 7); ctx.fill()
    ctx.fillStyle = '#0b0d10'; ctx.beginPath(); ctx.arc(m.X(x0), m.Y(y0), 2.5, 0, 7); ctx.fill()
  }

  // estremi: scan dei cambi di segno di f'  /  flessi: cambi di segno di f''.
  // Guardia: un cambio di segno attraverso un polo (asintoto dichiarato o salto
  // di f più grande del range) NON è un estremo/flesso reale → lo si salta.
  const span = ymax - ymin
  const verts = spec.asymptotes?.vertical ?? []
  const scan = (g: (x: number) => number, color: string) => {
    const N = 240
    let prev = g(xmin)
    let xPrev = xmin
    for (let i = 1; i <= N; i++) {
      const x = xmin + ((xmax - xmin) * i) / N
      const cur = g(x)
      const crossesPole = verts.some((vx) => (xPrev - vx) * (x - vx) <= 0)
      const jump = Math.abs(spec.f(x) - spec.f(xPrev))
      if (!crossesPole && jump <= span && isFinite(prev) && isFinite(cur) && prev * cur < 0) {
        const xc = (x + xPrev) / 2
        const yc = spec.f(xc)
        if (isFinite(yc) && yc >= ymin && yc <= ymax) {
          ctx.fillStyle = color; ctx.beginPath(); ctx.arc(m.X(xc), m.Y(yc), 5, 0, 7); ctx.fill()
          ctx.fillStyle = '#0b0d10'; ctx.beginPath(); ctx.arc(m.X(xc), m.Y(yc), 2, 0, 7); ctx.fill()
        }
      }
      prev = cur
      xPrev = x
    }
  }
  if (show.includes('extrema')) scan((x) => slope(x), '#5bc8f0')
  if (show.includes('inflection')) scan((x) => (spec.f(x + 1e-2) - 2 * spec.f(x) + spec.f(x - 1e-2)) / 1e-4, '#c98cf0')

  // markers dai dati
  for (const mk of spec.markers ?? []) {
    const my = mk.y ?? spec.f(mk.x)
    const col = mk.accent === 'orange' ? '#f0985c' : mk.accent === 'blue' ? '#5bc8f0' : mk.accent === 'purple' ? '#c98cf0' : '#bff35e'
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(m.X(mk.x), m.Y(my), 5, 0, 7); ctx.fill()
  }
}

/** Somma di Riemann (area firmata) con n rettangoli. */
export function riemannSum(spec: Riemann, n: number) {
  const dx = (spec.b - spec.a) / n
  const mode = spec.mode ?? 'mid'
  let sum = 0
  for (let i = 0; i < n; i++) {
    const xL = spec.a + i * dx
    const sx = mode === 'left' ? xL : mode === 'right' ? xL + dx : xL + dx / 2
    sum += spec.f(sx) * dx
  }
  return sum
}

export function drawRiemann(ctx: Ctx, w: number, h: number, spec: Riemann, st: VizState) {
  const [xmin, xmax] = spec.domain
  const [ymin, ymax] = spec.range
  const m = grid(ctx, w, h, xmin, xmax, ymin, ymax)
  const n = Math.max(1, Math.round(st.n ?? 8))
  const dx = (spec.b - spec.a) / n
  const mode = spec.mode ?? 'mid'
  ctx.fillStyle = 'rgba(191,243,94,.16)'
  ctx.strokeStyle = 'rgba(191,243,94,.5)'
  ctx.lineWidth = 1
  for (let i = 0; i < n; i++) {
    const xL = spec.a + i * dx
    const sx = mode === 'left' ? xL : mode === 'right' ? xL + dx : xL + dx / 2
    const hgt = spec.f(sx)
    const px0 = m.X(xL), px1 = m.X(xL + dx)
    const py0 = m.Y(0), py1 = m.Y(hgt)
    const top = Math.min(py0, py1)
    ctx.fillRect(px0, top, px1 - px0, Math.abs(py1 - py0))
    ctx.strokeRect(px0, top, px1 - px0, Math.abs(py1 - py0))
  }
  plot(ctx, m, spec.f, xmin, xmax, '#bff35e', 3)
}
