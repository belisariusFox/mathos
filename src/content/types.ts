// ============================================================================
// src/content/types.ts — Schema contenuti Mathos F2 (data-driven)
// ----------------------------------------------------------------------------
// Convenzioni:
//   - La matematica è KaTeX: stringhe TeX rese da <Tex>/<RichText>.
//   - Le funzioni nei dati sono closure TS (f, df, build...). I file contenuto
//     sono moduli .ts, non JSON: le closure sono ammesse e incoraggiate.
//   - La lezione è un array ORDINATO di blocchi (discriminated union su `kind`).
//     Un solo <BlockRenderer> fa lo switch. I tab "Intuizione/Formale/Esempio"
//     sopravvivono come blocco `tabs` opzionale (ricorsivo).
//   - Le viz interattive sono un blocco `viz` che punta al VIZ_REGISTRY (4 widget).
//     Aggiungere un TOPIC = aggiungere un file dati, zero codice.
//     Aggiungere un TIPO di blocco/viz = unico punto di codice ammesso.
// ============================================================================

// ---------- Tipi base ----------

/** Sorgente KaTeX in display mode, es. "f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}". */
export type Tex = string

/** Markdown-lite: testo con math inline tra $...$, **bold**, *italic*, `code`. */
export type RichText = string

/** Funzione reale di una variabile reale. Closure TS scritta a mano dall'autore. */
export type Fn = (x: number) => number

/** Colori d'accento del tema, esposti ai dati come enum stringa (no hex grezzi). */
export type Accent = 'lime' | 'orange' | 'blue' | 'purple'

// ---------- Controlli e readout dei widget viz ----------

/** Uno slider esposto da un widget. `id` è la chiave nello stato live (VizState). */
export type Slider = {
  id: string
  label: Tex
  min: number
  max: number
  step: number
  init: number
}

/** Stato live dei controlli di un widget: mappa id-slider -> valore corrente. */
export type VizState = Record<string, number>

/**
 * Valore derivato mostrato come stat-card. `compute` riceve lo stato live e ritorna un numero.
 * Es. { label: "f'(x_0)", compute: v => 2 * v.x0 }
 */
export type Readout = {
  label: Tex
  compute: (v: VizState) => number
  accent?: Accent
}

// ---------- VizSpec: union discriminata su `type` ----------

/** 1) function-explorer — la curva f con overlay opzionali. Il widget portante. */
export type FunctionExplorer = {
  type: 'function-explorer'
  f: Fn
  df?: Fn
  domain: [number, number]
  range: [number, number]
  show?: ('tangent' | 'secant' | 'dropline' | 'extrema' | 'inflection')[]
  sliders?: Slider[]
  readouts?: Readout[]
  markers?: { x: number; y?: number; label?: Tex; accent?: Accent }[]
  asymptotes?: { vertical?: number[]; horizontal?: number[] }
}

/** 2) riemann — somma di rettangoli sotto f su [a,b], n variabile. */
export type Riemann = {
  type: 'riemann'
  f: Fn
  a: number
  b: number
  domain: [number, number]
  range: [number, number]
  mode?: 'left' | 'right' | 'mid'
  exact?: number
  sliders?: Slider[]
}

/** 3) param-plot — famiglia parametrica costruita dagli slider. Generalizza Playground. */
export type ParamPlot = {
  type: 'param-plot'
  build: (v: VizState) => Fn
  domain: [number, number]
  range: [number, number]
  sliders: Slider[]
  readouts?: Readout[]
  formula?: Tex
}

/** 4) limit-table — tabella numerica f(c+h) per h->0 (lato sx/dx/both). */
export type LimitTable = {
  type: 'limit-table'
  f: Fn
  approach: number
  side?: 'both' | 'left' | 'right'
  hs?: number[]
}

/** La spec di un widget interattivo. Discriminata su `type`. */
export type VizSpec = FunctionExplorer | Riemann | ParamPlot | LimitTable

/** Le chiavi del registry, derivate dalla union: niente stringhe libere. */
export type VizType = VizSpec['type']

/** Props ricevute da ogni widget: la sua spec ristretta + altezza + canale stato live. */
export type VizProps<T extends VizSpec = VizSpec> = {
  spec: T
  height: number
  chips?: VizChip[]
}

/** Estrae la spec di un dato `type` dalla union. */
export type SpecOf<K extends VizType> = Extract<VizSpec, { type: K }>

// ---------- Blocchi della lezione ----------

export type Step = { tex: Tex; note?: RichText }

/** Etichetta sovrapposta al canvas di un blocco viz. */
export type VizChip = {
  text: RichText
  corner: 'tl' | 'tr' | 'bl' | 'br'
  accent?: Accent
}

export type Block =
  | { kind: 'prose'; text: RichText }
  | { kind: 'math'; tex: Tex; caption?: RichText }
  | { kind: 'callout'; tone: 'info' | 'warn' | 'key'; title?: RichText; text: RichText }
  | { kind: 'example'; title?: RichText; text: RichText; result?: Tex }
  | { kind: 'steps'; title?: RichText; steps: Step[] }
  | { kind: 'table'; head: RichText[]; rows: RichText[][] }
  | { kind: 'viz'; viz: VizSpec; height?: number; caption?: RichText; chips?: VizChip[] }
  | { kind: 'tabs'; tabs: { label: string; blocks: Block[] }[] }

// ---------- Quiz ----------

export type Question = {
  text: RichText
  opts: RichText[]
  correct: number
  ok: RichText
  no: RichText
}

export type Quiz = { questions: Question[] }

// ---------- Topic / Subject ----------

export type Topic = {
  id: string
  title: string
  /** sottotitolo della lezione + testo della card nella lista topic */
  blurb: string
  blocks: Block[]
  quiz?: Quiz
}

export type Subject = {
  id: string
  name: string
  desc: string
  color: string
  glyph: string
  topics: Topic[]
}
