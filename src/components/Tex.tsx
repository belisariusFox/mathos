import katex from 'katex'
import type { Accent } from '../content/types'
import { C } from '../theme'

export const accentColor: Record<Accent, string> = {
  lime: C.lime,
  orange: C.orange,
  blue: C.blue,
  purple: C.purple,
}

/** Rende sorgente KaTeX. `display` = formula centrata a blocco; altrimenti inline. */
export function Tex({ tex, display = false }: { tex: string; display?: boolean }) {
  let html: string
  try {
    html = katex.renderToString(tex, { displayMode: display, throwOnError: false })
  } catch {
    // Su errore di parse non rompere la pagina: mostra il sorgente grezzo.
    return <span style={{ fontFamily: C.mono, color: C.dim }}>{tex}</span>
  }
  return <span style={display ? { display: 'block', textAlign: 'center' } : undefined} dangerouslySetInnerHTML={{ __html: html }} />
}
