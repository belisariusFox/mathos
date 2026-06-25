import type { Topic } from '../types'

// Lezione 5 — La derivata come limite del rapporto incrementale.
// Standard OpenStax Calculus Vol.1: secante -> tangente per h->0, esempio f(x)=x^2.
export const topic: Topic = {
  id: '05-derivata-come-limite',
  title: 'La derivata come limite del rapporto incrementale',
  blurb: 'Dalla pendenza della secante a quella della tangente: cosa succede quando il passo $h$ tende a zero.',
  blocks: [
    {
      kind: 'prose',
      text: 'Nella lezione precedente la derivata era la pendenza della tangente. Ma come la *calcoliamo*? L\'idea è semplice: partiamo da una retta che si appoggia a **due** punti della curva — la **secante** — e la facciamo collassare su un solo punto.',
    },
    {
      kind: 'prose',
      text: 'Trascina $x_0$ per scegliere il punto di partenza, poi riduci il passo $h$: il secondo punto $\\,x_0+h\\,$ scivola verso $x_0$ e la secante si raddrizza fino a diventare la tangente.',
    },
    {
      kind: 'viz',
      height: 360,
      chips: [
        { text: '$f(x)=x^2$', corner: 'tl', accent: 'lime' },
        { text: 'secante $\\to$ tangente', corner: 'tr', accent: 'orange' },
      ],
      viz: {
        type: 'function-explorer',
        f: (x) => x * x,
        df: (x) => 2 * x,
        domain: [-4, 4],
        range: [-1, 9],
        show: ['secant', 'tangent', 'dropline'],
        sliders: [
          { id: 'x0', label: 'x_0', min: -3, max: 3, step: 0.05, init: 1 },
          { id: 'h', label: 'h', min: 0.05, max: 2, step: 0.01, init: 1.5 },
        ],
        readouts: [
          {
            label: '\\frac{f(x_0+h)-f(x_0)}{h}',
            compute: (v) => ((v.x0 + v.h) * (v.x0 + v.h) - v.x0 * v.x0) / v.h,
            accent: 'orange',
          },
          { label: "f'(x_0)=2x_0", compute: (v) => 2 * v.x0, accent: 'lime' },
        ],
      },
      caption: 'In arancione la pendenza della secante; in verde quella della tangente. Manda $h$ verso $0$ e guarda i due numeri avvicinarsi.',
    },
    {
      kind: 'math',
      tex: "f'(x_0)=\\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h}",
      caption: 'La derivata in $x_0$ è il limite del rapporto incrementale per $h\\to 0$.',
    },
    {
      kind: 'tabs',
      tabs: [
        {
          label: 'Intuizione',
          blocks: [
            {
              kind: 'prose',
              text: 'Il **rapporto incrementale** $\\dfrac{f(x_0+h)-f(x_0)}{h}$ è una pendenza onesta: variazione verticale diviso variazione orizzontale, *salita su corsa*, tra i due punti $x_0$ e $x_0+h$.',
            },
            {
              kind: 'prose',
              text: 'Finché $h$ è grande la secante taglia la curva e la sua pendenza è solo una media grossolana. Stringendo $h$ i due punti si avvicinano: la media diventa sempre più locale finché, al limite, descrive la curva *esattamente in quel punto*. Quella è la tangente.',
            },
            {
              kind: 'callout',
              tone: 'info',
              title: 'Perché non $h=0$ e basta?',
              text: 'Mettendo $h=0$ otterresti $\\tfrac{0}{0}$, privo di senso: con un solo punto non esiste una retta. Il **limite** ci permette di avvicinarci a $h=0$ quanto vogliamo senza arrivarci mai.',
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'prose',
              text: 'La pendenza della secante per i punti $\\big(x_0,\\,f(x_0)\\big)$ e $\\big(x_0+h,\\,f(x_0+h)\\big)$ è il rapporto incrementale:',
            },
            {
              kind: 'math',
              tex: 'm_{\\text{sec}}(h)=\\frac{f(x_0+h)-f(x_0)}{h}',
            },
            {
              kind: 'prose',
              text: 'La derivata si definisce come il valore limite di questa pendenza quando $h$ tende a $0$, **se** tale limite esiste ed è finito:',
            },
            {
              kind: 'math',
              tex: "f'(x_0)=\\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h}",
            },
            {
              kind: 'callout',
              tone: 'key',
              title: 'Notazione equivalente',
              text: 'Ponendo $x=x_0+h$ (quindi $h=x-x_0$ e $h\\to 0 \\iff x\\to x_0$) la stessa definizione si scrive $\\;f\'(x_0)=\\lim_{x\\to x_0}\\dfrac{f(x)-f(x_0)}{x-x_0}$.',
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'example',
              title: 'Il rapporto incrementale di $f(x)=x^2$',
              text: 'Sviluppiamo il numeratore e semplifichiamo prima di passare al limite. Il punto chiave è che $h$ si elide e l\'indeterminazione $\\tfrac{0}{0}$ sparisce.',
            },
            {
              kind: 'steps',
              steps: [
                { tex: '\\frac{f(x_0+h)-f(x_0)}{h}=\\frac{(x_0+h)^2-x_0^2}{h}', note: 'Sostituisco $f(x)=x^2$.' },
                { tex: '=\\frac{x_0^2+2x_0 h+h^2-x_0^2}{h}', note: 'Sviluppo il quadrato del binomio.' },
                { tex: '=\\frac{2x_0 h+h^2}{h}=2x_0+h', note: 'I termini $x_0^2$ si cancellano; divido per $h\\neq 0$.' },
                { tex: "f'(x_0)=\\lim_{h\\to 0}\\,(2x_0+h)=2x_0", note: 'Ora $h\\to 0$ è immediato: niente più indeterminazione.' },
              ],
            },
            {
              kind: 'prose',
              text: 'Risultato: $f\'(x_0)=2x_0$, in accordo con la regola della potenza. Confrontalo nella viz: il numero arancione (secante) vale $2x_0+h$ e converge al verde (tangente) $2x_0$ man mano che riduci $h$.',
            },
          ],
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'In una riga',
      text: 'Derivata = pendenza della tangente = **limite** della pendenza della secante quando il passo $h$ si annulla.',
    },
  ],
  quiz: {
    questions: [
      {
        text: 'Quale espressione definisce la derivata $f\'(x_0)$?',
        opts: [
          '$\\lim_{h\\to 0}\\dfrac{f(x_0+h)-f(x_0)}{h}$',
          '$\\dfrac{f(x_0+h)-f(x_0)}{h}$ con $h=0$',
          '$\\lim_{h\\to\\infty}\\dfrac{f(x_0+h)-f(x_0)}{h}$',
          '$f(x_0+h)-f(x_0)$',
        ],
        correct: 0,
        ok: 'Esatto: è il limite del rapporto incrementale per $h\\to 0$.',
        no: 'È il **limite** del rapporto incrementale per $h\\to 0$: porre $h=0$ darebbe $\\tfrac{0}{0}$, e $h\\to\\infty$ non descrive un comportamento locale.',
      },
      {
        text: 'Cosa rappresenta geometricamente il rapporto incrementale $\\dfrac{f(x_0+h)-f(x_0)}{h}$ prima di fare il limite?',
        opts: [
          'La pendenza della retta tangente in $x_0$',
          'La pendenza della retta secante tra $x_0$ e $x_0+h$',
          "L'area tra la curva e l'asse $x$",
          'Il valore della funzione in $x_0$',
        ],
        correct: 1,
        ok: 'Corretto: è la pendenza della secante per i due punti $x_0$ e $x_0+h$. Diventa tangente solo al limite $h\\to 0$.',
        no: 'Con $h\\neq 0$ ci sono due punti distinti: il rapporto è la pendenza della **secante**. La tangente si ottiene solo facendo $h\\to 0$.',
      },
      {
        text: 'Per $f(x)=x^2$, a cosa si semplifica il rapporto incrementale $\\dfrac{(x_0+h)^2-x_0^2}{h}$ (con $h\\neq 0$)?',
        opts: ['$2x_0$', '$2x_0+h$', '$x_0^2+h$', '$2x_0 h$'],
        correct: 1,
        ok: 'Esatto: il numeratore è $2x_0 h+h^2$, e dividendo per $h$ resta $2x_0+h$. Al limite $h\\to 0$ dà $2x_0$.',
        no: 'Sviluppa: $(x_0+h)^2-x_0^2=2x_0 h+h^2$. Diviso $h$ resta $2x_0+h$ (non ancora il limite). Solo dopo $h\\to 0$ ottieni $2x_0$.',
      },
      {
        text: 'Cosa accade alla secante quando $h\\to 0$?',
        opts: [
          'Diventa orizzontale',
          'Si avvicina sempre più alla retta tangente in $x_0$',
          'Scompare perché la pendenza diverge',
          'Resta invariata',
        ],
        correct: 1,
        ok: 'Corretto: i due punti collassano in uno e la secante tende alla tangente in $x_0$.',
        no: 'Il secondo punto $x_0+h$ scivola verso $x_0$: la secante ruota fino a coincidere con la **tangente** in $x_0$.',
      },
    ],
  },
}
