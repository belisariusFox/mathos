import type { Topic } from '../types'

// TOPIC CANONICO — fa da template di qualità per gli altri.
// Migrazione 1:1 della Lezione hardcoded: f(x)=x², tangente trascinabile, 3 tab, quiz.
export const derivataPendenza: Topic = {
  id: '04-derivata-pendenza',
  title: 'La retta tangente e la pendenza',
  blurb: 'La derivata in un punto come pendenza della tangente che scivola lungo la curva.',
  blocks: [
    {
      kind: 'prose',
      text: 'Trascina il punto lungo la curva di $f(x)=x^2$. La retta tangente mostra la *pendenza istantanea*: il valore della derivata $f\'(x_0)$ in quel punto.',
    },
    {
      kind: 'viz',
      height: 360,
      chips: [
        { text: '$f(x)=x^2$', corner: 'tl', accent: 'lime' },
        { text: 'retta tangente', corner: 'tr', accent: 'orange' },
      ],
      viz: {
        type: 'function-explorer',
        f: (x) => x * x,
        df: (x) => 2 * x,
        domain: [-4, 4],
        range: [-1, 9],
        show: ['tangent', 'dropline'],
        sliders: [{ id: 'x0', label: 'x_0', min: -3, max: 3, step: 0.05, init: 1 }],
        readouts: [
          { label: "f'(x_0)", compute: (v) => 2 * v.x0, accent: 'lime' },
          { label: 'f(x_0)', compute: (v) => v.x0 * v.x0 },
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
              text: 'Se zoomi sempre di più su un punto della curva, questa diventa quasi una retta. La **pendenza** di quella retta è la derivata: ti dice quanto velocemente $f$ sta crescendo proprio lì. A $x_0$ negativi scende, a $x_0$ positivi sale, e in $0$ è piatta.',
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'math',
              tex: "f'(x_0)=\\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h}",
              caption: 'Il limite del rapporto incrementale.',
            },
            {
              kind: 'prose',
              text: 'È la pendenza della secante che diventa tangente quando $h$ tende a zero.',
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'example',
              title: 'Sul nostro esempio',
              text: 'Per $f(x)=x^2$ la regola della potenza dà $f\'(x)=2x$. Nel punto corrente:',
              result: "f'(x_0)=2\\,x_0",
            },
          ],
        },
      ],
    },
  ],
  quiz: {
    questions: [
      {
        text: 'Qual è la derivata di $f(x)=x^2$?',
        opts: ['$2x$', '$x^2$', '$2$', '$\\tfrac{1}{2}x^2$'],
        correct: 0,
        ok: "La regola della potenza: l'esponente scende davanti e si riduce di 1 → $2x$.",
        no: 'Regola della potenza: $\\frac{d}{dx}x^n = n\\,x^{n-1}$. Con $n=2$ ottieni $2x$.',
      },
      {
        text: 'Geometricamente, cosa rappresenta la derivata in un punto?',
        opts: ["L'area sotto la curva", 'La pendenza della retta tangente', 'Il valore massimo della funzione', "Il limite all'infinito"],
        correct: 1,
        ok: 'Esatto: è la pendenza della tangente, cioè il tasso di variazione istantaneo.',
        no: "L'area sotto la curva è l'integrale. La derivata è la pendenza della tangente.",
      },
      {
        text: 'Quanto vale la derivata di $f(x)=\\sin x$?',
        opts: ['$-\\sin x$', '$\\cos x$', '$\\tan x$', '$-\\cos x$'],
        correct: 1,
        ok: 'Corretto: $\\frac{d}{dx}\\sin x = \\cos x$.',
        no: 'La derivata del seno è il coseno: $\\frac{d}{dx}\\sin x = \\cos x$.',
      },
    ],
  },
}
