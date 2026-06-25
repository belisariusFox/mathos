import type { Topic } from '../types'

// Regole di derivazione — standard OpenStax Calculus Vol.1 (CC BY), voce Mathos.
// Costante, costante per funzione, somma/differenza, prodotto, quoziente.
export const topic: Topic = {
  id: '06-regole-derivazione',
  title: 'Le regole di derivazione',
  blurb: 'Somma, prodotto, quoziente e costante: derivare per regole, senza tornare ogni volta al limite.',
  blocks: [
    {
      kind: 'prose',
      text: 'Calcolare ogni derivata con il limite del rapporto incrementale è faticoso. Per fortuna le derivate si combinano in modo prevedibile: poche **regole** ti permettono di derivare quasi tutto a colpo d\'occhio, trattando le funzioni come mattoncini da assemblare.',
    },
    {
      kind: 'callout',
      tone: 'info',
      title: 'L\'idea di fondo',
      text: 'Una funzione complicata di solito è fatta di pezzi semplici **sommati, moltiplicati o divisi**. Se sai derivare i pezzi e sai come la derivazione reagisce a $+$, $\\times$ e $\\div$, hai finito.',
    },
    {
      kind: 'prose',
      text: 'Ecco le regole fondamentali. Nelle formule $u$ e $v$ sono funzioni di $x$, mentre $c$ è una costante.',
    },
    {
      kind: 'table',
      head: ['Regola', 'Funzione', 'Derivata'],
      rows: [
        ['Costante', '$c$', '$0$'],
        ['Potenza', '$x^{n}$', '$n\\,x^{n-1}$'],
        ['Costante per funzione', '$c\\,u$', '$c\\,u\'$'],
        ['Somma / differenza', '$u \\pm v$', '$u\' \\pm v\'$'],
        ['Prodotto', '$u\\,v$', '$u\'v + u\\,v\'$'],
        ['Quoziente', '$\\dfrac{u}{v}$', '$\\dfrac{u\'v - u\\,v\'}{v^{2}}$'],
      ],
    },
    {
      kind: 'tabs',
      tabs: [
        {
          label: 'Intuizione',
          blocks: [
            {
              kind: 'prose',
              text: 'La **linearità** (costante per funzione + somma) è la più naturale: scalare una funzione scala la sua pendenza, e la pendenza di una somma è la somma delle pendenze. La derivata "passa attraverso" $+$ e $-$ senza sorprese.',
            },
            {
              kind: 'prose',
              text: 'Il **prodotto** invece NON è il prodotto delle derivate. Pensa a un rettangolo con lati $u$ e $v$ che crescono: l\'area aumenta sia perché si allarga ($u\'v$) sia perché si alza ($u\\,v\'$). I due contributi si sommano: $u\'v + u\\,v\'$.',
            },
            {
              kind: 'prose',
              text: 'Il **quoziente** segue lo stesso spirito ma con un segno meno (il denominatore "lavora contro") e una divisione per $v^2$ che tiene conto della scala.',
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'math',
              tex: '(u \\pm v)\' = u\' \\pm v\'',
              caption: 'Linearità: derivata di una combinazione di funzioni.',
            },
            {
              kind: 'math',
              tex: '(u\\,v)\' = u\'v + u\\,v\'',
              caption: 'Regola del prodotto.',
            },
            {
              kind: 'math',
              tex: '\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - u\\,v\'}{v^{2}}',
              caption: 'Regola del quoziente, valida dove $v \\neq 0$.',
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'example',
              title: 'Combinazione lineare',
              text: 'Deriviamo $f(x)=3x^4 - 5x^2 + 7$. Linearità + regola della potenza, termine per termine:',
              result: 'f\'(x)=12x^3 - 10x',
            },
          ],
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'L\'errore più comune',
      text: 'La derivata di un prodotto **non** è $u\'v\'$, e quella di un quoziente **non** è $u\'/v\'$. Servono le regole complete: $u\'v + u\\,v\'$ e $\\dfrac{u\'v - u\\,v\'}{v^{2}}$. Nel quoziente, occhio all\'ordine: al numeratore viene **prima** $u\'v$.',
    },
    {
      kind: 'steps',
      title: 'Regola del prodotto: $f(x)=x^2\\sin x$',
      steps: [
        { tex: 'u = x^2, \\quad v = \\sin x', note: 'Identifico i due fattori.' },
        { tex: 'u\' = 2x, \\quad v\' = \\cos x', note: 'Derivo ciascun fattore separatamente.' },
        { tex: 'f\'(x) = u\'v + u\\,v\'', note: 'Applico la regola del prodotto.' },
        { tex: 'f\'(x) = 2x\\,\\sin x + x^2\\cos x', note: 'Sostituisco e ottengo la derivata.' },
      ],
    },
    {
      kind: 'steps',
      title: 'Regola del quoziente: $g(x)=\\dfrac{x}{x^2+1}$',
      steps: [
        { tex: 'u = x, \\quad v = x^2 + 1', note: 'Numeratore e denominatore.' },
        { tex: 'u\' = 1, \\quad v\' = 2x', note: 'Derivo sopra e sotto.' },
        { tex: 'g\'(x) = \\frac{u\'v - u\\,v\'}{v^2} = \\frac{1\\cdot(x^2+1) - x\\cdot 2x}{(x^2+1)^2}', note: 'Applico la regola, attento all\'ordine.' },
        { tex: 'g\'(x) = \\frac{1 - x^2}{(x^2+1)^2}', note: 'Semplifico il numeratore: $x^2 + 1 - 2x^2 = 1 - x^2$.' },
      ],
    },
    {
      kind: 'prose',
      text: 'Le regole si **compongono**: una stessa funzione può richiederne più di una. Vediamo un prodotto a tre fattori risolto come prodotto annidato.',
    },
    {
      kind: 'example',
      title: 'Mettendo tutto insieme',
      text: 'Per $h(x)=x^2\\sin x$ abbiamo trovato $h\'(x)=2x\\sin x + x^2\\cos x$. Trascina $x_0$ sul grafico qui sotto: la pendenza della tangente (in arancione) coincide sempre con il valore di $h\'(x_0)$.',
    },
    {
      kind: 'viz',
      height: 360,
      caption: 'La derivata calcolata con la regola del prodotto, verificata graficamente.',
      chips: [
        { text: '$h(x)=x^2\\sin x$', corner: 'tl', accent: 'lime' },
        { text: 'tangente', corner: 'tr', accent: 'orange' },
      ],
      viz: {
        type: 'function-explorer',
        f: (x) => x * x * Math.sin(x),
        df: (x) => 2 * x * Math.sin(x) + x * x * Math.cos(x),
        domain: [-4, 4],
        range: [-8, 8],
        show: ['tangent', 'dropline'],
        sliders: [{ id: 'x0', label: 'x_0', min: -3.5, max: 3.5, step: 0.05, init: 1 }],
        readouts: [
          { label: "h'(x_0)", compute: (v) => 2 * v.x0 * Math.sin(v.x0) + v.x0 * v.x0 * Math.cos(v.x0), accent: 'lime' },
          { label: 'h(x_0)', compute: (v) => v.x0 * v.x0 * Math.sin(v.x0) },
        ],
      },
    },
  ],
  quiz: {
    questions: [
      {
        text: 'Qual è la derivata di $f(x)=x^2\\sin x$?',
        opts: [
          '$2x\\cos x$',
          '$2x\\sin x + x^2\\cos x$',
          '$2x\\sin x - x^2\\cos x$',
          '$x^2\\cos x$',
        ],
        correct: 1,
        ok: 'Esatto: regola del prodotto con $u=x^2$, $v=\\sin x$ → $u\'v + u\\,v\' = 2x\\sin x + x^2\\cos x$.',
        no: 'La derivata di un prodotto è $u\'v + u\\,v\'$, non il prodotto delle derivate. Qui dà $2x\\sin x + x^2\\cos x$.',
      },
      {
        text: 'Applicando la regola del quoziente a $g(x)=\\dfrac{x}{x^2+1}$, quanto vale $g\'(x)$?',
        opts: [
          '$\\dfrac{1}{2x}$',
          '$\\dfrac{1 - x^2}{(x^2+1)^2}$',
          '$\\dfrac{x^2 - 1}{(x^2+1)^2}$',
          '$\\dfrac{2x^2 + 1}{(x^2+1)^2}$',
        ],
        correct: 1,
        ok: 'Corretto: $\\dfrac{u\'v - u\\,v\'}{v^2} = \\dfrac{(x^2+1) - 2x^2}{(x^2+1)^2} = \\dfrac{1 - x^2}{(x^2+1)^2}$.',
        no: 'Attento all\'ordine al numeratore: è $u\'v - u\\,v\' = (x^2+1) - 2x^2 = 1 - x^2$. La terza opzione ha il segno invertito.',
      },
      {
        text: 'Qual è la derivata della combinazione lineare $f(x)=3x^4 - 5x^2 + 7$?',
        opts: [
          '$12x^3 - 10x$',
          '$12x^3 - 10x + 7$',
          '$3x^3 - 5x$',
          '$12x^4 - 10x^2$',
        ],
        correct: 0,
        ok: 'Esatto: derivi termine per termine. La costante $7$ ha derivata $0$ e sparisce → $12x^3 - 10x$.',
        no: 'Per linearità deriva ogni termine: $3\\cdot 4x^3 - 5\\cdot 2x + 0 = 12x^3 - 10x$. La costante si annulla.',
      },
      {
        text: 'Vero o falso: la derivata di un prodotto $u\\,v$ è uguale a $u\'\\,v\'$.',
        opts: [
          'Vero, le derivate si moltiplicano come le funzioni',
          'Falso: è $u\'v + u\\,v\'$',
          'Vero, ma solo se $u$ e $v$ sono polinomi',
          'Falso: è $u\'v - u\\,v\'$',
        ],
        correct: 1,
        ok: 'Giusto: la regola del prodotto somma due contributi, $u\'v + u\\,v\'$. Moltiplicare le derivate è l\'errore classico.',
        no: 'La derivata di un prodotto NON è il prodotto delle derivate: è $u\'v + u\\,v\'$, sempre.',
      },
    ],
  },
}
