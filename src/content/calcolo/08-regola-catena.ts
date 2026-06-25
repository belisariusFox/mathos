import type { Topic } from '../types'

// TOPIC 08 — La regola della catena.
// Ancorato a OpenStax Calculus Vol.1 (cap. 3.6 The Chain Rule):
// (f∘g)'(x) = f'(g(x)) · g'(x). Esempio canonico h(x)=sin(x^2):
// esterna f(u)=sin(u) → f'(u)=cos(u); interna u=g(x)=x^2 → g'(x)=2x;
// quindi h'(x)=cos(x^2)·2x = 2x cos(x^2).
// function-explorer su sin(x^2) con tangente trascinabile per leggere f'(x0).
export const topic: Topic = {
  id: '08-regola-catena',
  title: 'La regola della catena',
  blurb: 'Derivare funzioni composte: la derivata esterna calcolata sull\'interna, moltiplicata per la derivata dell\'interna.',
  blocks: [
    {
      kind: 'prose',
      text: 'Una funzione **composta** è una funzione dentro un\'altra, come $\\sin(x^2)$: prima elevi al quadrato, poi fai il seno. La regola della catena dice come derivarla — e quasi nessuna derivata reale se ne salva. Trascina il punto lungo $f(x)=\\sin(x^2)$: la pendenza oscilla sempre più in fretta perché *anche l\'interno* $x^2$ accelera.',
    },
    {
      kind: 'viz',
      height: 360,
      chips: [
        { text: '$f(x)=\\sin(x^2)$', corner: 'tl', accent: 'lime' },
        { text: 'retta tangente', corner: 'tr', accent: 'orange' },
      ],
      viz: {
        type: 'function-explorer',
        f: (x) => Math.sin(x * x),
        df: (x) => 2 * x * Math.cos(x * x),
        domain: [-3, 3],
        range: [-1.5, 1.5],
        show: ['tangent'],
        sliders: [{ id: 'x0', label: 'x_0', min: -3, max: 3, step: 0.05, init: 1 }],
        readouts: [
          { label: "f'(x_0)=2x_0\\cos(x_0^2)", compute: (v) => 2 * v.x0 * Math.cos(v.x0 * v.x0), accent: 'lime' },
          { label: 'f(x_0)', compute: (v) => Math.sin(v.x0 * v.x0) },
        ],
      },
    },
    {
      kind: 'tabs',
      tabs: [
        {
          label: 'Intuizione',
          blocks: [
            {
              kind: 'prose',
              text: 'Immagina due ingranaggi collegati. L\'interno $u=x^2$ gira a una certa velocità ($u\'=2x$); l\'esterno $\\sin u$ risponde con la sua sensibilità ($\\cos u$). La velocità finale è il **prodotto** delle due: se l\'interno gira il doppio più in fretta, anche l\'uscita cambia il doppio più in fretta.',
            },
            {
              kind: 'callout',
              tone: 'info',
              title: 'Da fuori verso dentro',
              text: 'Deriva prima il guscio esterno *lasciando intatto l\'interno*, poi moltiplica per la derivata di ciò che sta dentro. Esterna **calcolata sull\'interna**, per derivata interna.',
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'math',
              tex: '(f\\circ g)\'(x)=f\'\\big(g(x)\\big)\\cdot g\'(x)',
              caption: 'La derivata della composta è il prodotto delle derivate, valutate al punto giusto.',
            },
            {
              kind: 'prose',
              text: 'In notazione di Leibniz, con $y=f(u)$ e $u=g(x)$, le variazioni si **moltiplicano** lungo la catena:',
            },
            {
              kind: 'math',
              tex: '\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}',
              caption: 'Come se i $du$ si semplificassero.',
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'example',
              title: 'Derivare $f(x)=\\sin(x^2)$',
              text: 'Esterna $\\sin u$ con $u=x^2$. La derivata esterna è $\\cos u$, l\'interna è $u\'=2x$. Le moltiplico:',
              result: 'f\'(x)=\\cos(x^2)\\cdot 2x=2x\\cos(x^2)',
            },
          ],
        },
      ],
    },
    {
      kind: 'steps',
      title: 'Il metodo, passo per passo (su $\\sin(x^2)$)',
      steps: [
        { tex: 'h(x)=f\\big(g(x)\\big),\\quad f(u)=\\sin u,\\quad g(x)=x^2', note: 'Riconosci esterna e interna.' },
        { tex: 'f\'(u)=\\cos u', note: 'Derivata dell\'esterna, lasciando $u$ com\'è.' },
        { tex: 'g\'(x)=2x', note: 'Derivata dell\'interna.' },
        { tex: 'h\'(x)=f\'\\big(g(x)\\big)\\cdot g\'(x)=\\cos(x^2)\\cdot 2x', note: 'Rimetti $u=x^2$ e moltiplica.' },
        { tex: 'h\'(x)=2x\\cos(x^2)', note: 'Risultato finale, riordinato.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'Il caso esponenziale',
      text: 'Con $e^{g(x)}$ l\'esterna $e^u$ è derivata di se stessa, quindi resta $e^{g(x)}$ e si moltiplica per $g\'(x)$: $\\frac{d}{dx}e^{g(x)}=e^{g(x)}\\,g\'(x)$. Ad esempio $\\frac{d}{dx}e^{3x}=3e^{3x}$ e $\\frac{d}{dx}e^{x^2}=2x\\,e^{x^2}$.',
    },
    {
      kind: 'table',
      head: ['Composta', 'Esterna $f\'$', 'Interna $g\'$', 'Derivata'],
      rows: [
        ['$\\sin(x^2)$', '$\\cos u$', '$2x$', '$2x\\cos(x^2)$'],
        ['$(3x+1)^5$', '$5u^4$', '$3$', '$15(3x+1)^4$'],
        ['$e^{x^2}$', '$e^u$', '$2x$', '$2x\\,e^{x^2}$'],
        ['$\\cos(5x)$', '$-\\sin u$', '$5$', '$-5\\sin(5x)$'],
        ['$\\sqrt{x^2+1}$', '$\\dfrac{1}{2\\sqrt{u}}$', '$2x$', '$\\dfrac{x}{\\sqrt{x^2+1}}$'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'L\'errore tipico',
      text: 'Dimenticare il fattore interno. La derivata di $\\sin(x^2)$ **non** è $\\cos(x^2)$: manca il $\\cdot 2x$. Quel pezzo c\'è sempre, a meno che l\'interna non sia $x$ (allora $g\'=1$ e non si vede).',
    },
  ],
  quiz: {
    questions: [
      {
        text: 'Nella funzione $\\cos(x^3)$, qual è la funzione *interna*?',
        opts: ['$x^3$', '$\\cos x$', '$\\cos(x^3)$', '$3x^2$'],
        correct: 0,
        ok: 'Esatto: l\'interna è ciò che sta dentro il coseno, cioè $g(x)=x^3$. L\'esterna è $\\cos u$.',
        no: 'L\'interna è l\'argomento del coseno: $g(x)=x^3$. La $\\cos$ è invece la funzione esterna.',
      },
      {
        text: 'Quanto vale $\\dfrac{d}{dx}\\sin(x^2)$?',
        opts: ['$2x\\cos(x^2)$', '$\\cos(x^2)$', '$2x\\cos x$', '$\\cos(2x)$'],
        correct: 0,
        ok: 'Sì: derivata esterna $\\cos(x^2)$ per derivata interna $2x$, cioè $2x\\cos(x^2)$.',
        no: 'Regola della catena: $\\cos(x^2)\\cdot\\frac{d}{dx}(x^2)=\\cos(x^2)\\cdot 2x=2x\\cos(x^2)$. Il fattore $2x$ non va dimenticato.',
      },
      {
        text: 'Quanto vale $\\dfrac{d}{dx}e^{3x}$?',
        opts: ['$3e^{3x}$', '$e^{3x}$', '$3x\\,e^{3x}$', '$e^{3}$'],
        correct: 0,
        ok: 'Corretto: $e^{g(x)}$ resta $e^{3x}$ e si moltiplica per $g\'(x)=3$, quindi $3e^{3x}$.',
        no: 'Catena con l\'esponenziale: $\\frac{d}{dx}e^{g(x)}=e^{g(x)}g\'(x)$. Qui $g(x)=3x$, $g\'=3$, quindi $3e^{3x}$.',
      },
      {
        text: 'Qual è il modo corretto di applicare la regola della catena a $f(g(x))$?',
        opts: [
          'Derivata esterna calcolata sull\'interna, per derivata interna',
          'Derivata esterna per derivata interna, entrambe calcolate in $x$',
          'Prodotto di $f(x)$ e $g(x)$',
          'Solo la derivata della funzione esterna',
        ],
        correct: 0,
        ok: 'Esatto: $f\'\\big(g(x)\\big)\\cdot g\'(x)$. L\'esterna va valutata *sull\'interna*, non su $x$.',
        no: 'La formula è $f\'\\big(g(x)\\big)\\cdot g\'(x)$: la derivata esterna si calcola tenendo dentro $g(x)$, poi si moltiplica per $g\'(x)$.',
      },
    ],
  },
}
