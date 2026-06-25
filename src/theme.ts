import type { CSSProperties } from 'react'

/** Palette del prototipo Mathos. */
export const C = {
  bg: '#0b0d10',
  bg2: '#0d0f13',
  panel: '#14181e',
  panelDark: '#0e1116',
  raised: '#1b2027',
  line: 'rgba(255,255,255,.07)',
  line2: 'rgba(255,255,255,.08)',
  text: '#e6e9ee',
  dim: '#8a93a0',
  sub: '#a4adba',
  soft: '#cdd4dd',
  lime: '#bff35e',
  orange: '#f0985c',
  blue: '#5bc8f0',
  purple: '#c98cf0',
  green: '#6fd66f',
  red: '#e06b6b',
  mono: "'JetBrains Mono', monospace",
}

export const fmt = (n: number) => (Math.round(n * 100) / 100).toString()

export const card: CSSProperties = {
  background: C.panel,
  border: `1px solid ${C.line}`,
  borderRadius: 12,
  padding: 16,
}

export const monoLabel: CSSProperties = {
  fontSize: 11,
  color: C.dim,
  textTransform: 'uppercase',
  letterSpacing: '.05em',
}

export const ghostBtn: CSSProperties = {
  background: C.raised,
  color: C.text,
  border: `1px solid rgba(255,255,255,.12)`,
  borderRadius: 10,
  padding: 13,
  fontSize: 14,
  fontWeight: 600,
  fontFamily: 'inherit',
  cursor: 'pointer',
}

export const primaryBtn: CSSProperties = {
  background: C.lime,
  color: C.bg,
  border: 'none',
  borderRadius: 10,
  padding: '13px 26px',
  fontSize: 14,
  fontWeight: 600,
  fontFamily: 'inherit',
  cursor: 'pointer',
}
