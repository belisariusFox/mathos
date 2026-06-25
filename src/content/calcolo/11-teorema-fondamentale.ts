import type { Topic } from '../types'

// TOPIC 11 — Teorema fondamentale del calcolo (TFC).
// Ancorato a OpenStax "Calculus" Vol.1: funzione area A(x)=∫_a^x f(t)dt, A'(x)=f(x) (TFC parte 1),
// e Newton–Leibniz ∫_a^b f = F(b)-F(a) (TFC parte 2). Esempio canonico: ∫_0^2 x^2 = 8/3.
export const topic: Topic = {
  id: '11-teorema-fondamentale',
  title: 'Il teorema fondamentale del calcolo',
  blurb: 'Derivata e integrale sono operazioni inverse: la funzione area ha derivata $f$, e l\'integrale si calcola con le primitive.',
  blocks: [
    {
      kind: 'prose',
      text: 'Fin qui derivate e integrali sembravano due mondi separati: la *pendenza* da una parte, l\'*area* dall\'altra. Il **teorema fondamentale del calcolo** li collega: sono operazioni una l\'inversa dell\'altra. Trascina $b$ e guarda crescere l\'area accumulata sotto $f(x)=x^2$.',
    },
    {
      kind: 'viz',
      height: 360,
      chips: [
        { text: '$f(x)=x^2$', corner: 'tl', accent: 'lime' },
        { text: 'area da $0$ a $b$', corner: 'tr', accent: 'orange' },
      ],
      viz: {
        type: 'function-explorer',
        f: (x) => x * x,
        domain: [0, 3],
        range: [-0.5, 9],
        show: [],
        sliders: [{ id: 'b', label: 'b', min: 0, max: 3, step: 0.05, init: 2 }],
        readouts: [
          { label: 'A(b)=\\int_0^b t^2\\,dt', compute: (v) => (v.b * v.b * v.b) / 3, accent: 'orange' },
          { label: 'f(b)=b^2', compute: (v) => v.b * v.b, accent: 'lime' },
        ],
      },
    },
    {
      kind: 'prose',
      text: 'Definiamo la **funzione area** $A(x)=\\int_a^x f(t)\\,dt$: a ogni estremo destro $x$ associa l\'area accumulata da $a$ fino a lì. Nel widget $a=0$ e $x=b$. La domanda chiave: come cambia $A$ quando muovo $b$?',
    },
    {
      kind: 'tabs',
      tabs: [
        {
          label: 'Intuizione',
          blocks: [
            {
              kind: 'prose',
              text: 'Sposta $b$ di una quantità minuscola $h$: aggiungi una sottile striscia di area, larga $h$ e alta circa $f(b)$. Quindi $A(b+h)-A(b)\\approx f(b)\\cdot h$. La **velocità** con cui l\'area cresce è proprio l\'altezza della curva in quel punto.',
            },
            {
              kind: 'callout',
              tone: 'key',
              title: 'In una frase',
              text: 'La derivata della funzione area è la funzione stessa: $A\'(x)=f(x)$. Integrare e poi derivare ti riporta al punto di partenza.',
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'prose',
              text: '**Parte 1.** Se $f$ è continua su $[a,b]$ e $A(x)=\\int_a^x f(t)\\,dt$, allora $A$ è derivabile e la sua derivata è $f$:',
            },
            {
              kind: 'math',
              tex: 'A\'(x)=\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)',
              caption: 'La funzione area è una primitiva di $f$.',
            },
            {
              kind: 'prose',
              text: '**Parte 2 (Newton–Leibniz).** Se $F$ è una qualsiasi primitiva di $f$, cioè $F\'=f$, allora l\'integrale definito si calcola valutando $F$ agli estremi:',
            },
            {
              kind: 'math',
              tex: '\\int_a^b f(x)\\,dx = F(b)-F(a)',
              caption: 'Niente più limiti di somme di Riemann: basta una primitiva.',
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'example',
              title: 'Area sotto $x^2$',
              text: 'Una primitiva di $f(x)=x^2$ è $F(x)=\\tfrac{x^3}{3}$, perché $F\'(x)=x^2$. Per l\'area su $[0,2]$ valutiamo $F$ agli estremi:',
              result: '\\int_0^2 x^2\\,dx = \\frac{2^3}{3}-\\frac{0^3}{3}=\\frac{8}{3}',
            },
            {
              kind: 'prose',
              text: 'Lo stesso $\\tfrac{8}{3}$ che la somma di Riemann approssimava con sempre più rettangoli: qui è esatto e immediato. Nel widget, con $b=2$ leggi $A(b)=\\tfrac{8}{3}\\approx 2.67$.',
            },
          ],
        },
      ],
    },
    {
      kind: 'steps',
      title: 'Calcolare un integrale definito con Newton–Leibniz',
      steps: [
        { tex: '\\int_0^b x^2\\,dx', note: 'Vogliamo l\'area sotto $x^2$ da $0$ a $b$, come nel widget.' },
        { tex: 'F(x)=\\frac{x^3}{3}\\quad\\Longleftarrow\\quad F\'(x)=x^2', note: 'Trova una primitiva: una funzione la cui derivata è $f$.' },
        { tex: '\\int_0^b x^2\\,dx = F(b)-F(0)', note: 'Applica il teorema: valuta la primitiva agli estremi.' },
        { tex: '= \\frac{b^3}{3}-\\frac{0^3}{3}=\\frac{b^3}{3}', note: 'Ecco perché il readout del widget è esattamente $b^3/3$.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'info',
      title: 'Perché la costante non conta',
      text: 'Se $F$ è una primitiva, lo è anche $F+C$ per ogni costante $C$. Ma nella differenza $F(b)-F(a)$ la costante si cancella: il risultato dell\'integrale definito non dipende da quale primitiva scegli.',
    },
  ],
  quiz: {
    questions: [
      {
        text: 'Sia $A(x)=\\int_a^x f(t)\\,dt$ con $f$ continua. Quanto vale $A\'(x)$?',
        opts: ['$f(x)$', '$f\'(x)$', '$F(x)-F(a)$', '$0$'],
        correct: 0,
        ok: 'Esatto: è la prima parte del teorema fondamentale. La funzione area è una primitiva di $f$, quindi $A\'(x)=f(x)$.',
        no: 'La derivata della funzione area è la funzione integranda valutata in $x$: $A\'(x)=f(x)$. Derivare annulla l\'integrare.',
      },
      {
        text: 'Se $F$ è una primitiva di $f$ (cioè $F\'=f$), come si calcola $\\int_a^b f(x)\\,dx$?',
        opts: ['$F(b)\\cdot F(a)$', '$F(b)-F(a)$', '$f(b)-f(a)$', '$F\'(b)-F\'(a)$'],
        correct: 1,
        ok: 'Corretto: è la formula di Newton–Leibniz, $\\int_a^b f = F(b)-F(a)$. Si valuta la primitiva agli estremi e si sottrae.',
        no: 'La formula di Newton–Leibniz è $\\int_a^b f(x)\\,dx = F(b)-F(a)$: differenza dei valori della *primitiva* agli estremi, non un prodotto né $f$ stessa.',
      },
      {
        text: 'Quanto vale $\\int_0^b x^2\\,dx$?',
        opts: ['$b^3$', '$\\dfrac{b^3}{3}$', '$2b$', '$\\dfrac{b^2}{2}$'],
        correct: 1,
        ok: 'Giusto: una primitiva di $x^2$ è $\\tfrac{x^3}{3}$, quindi l\'integrale vale $\\tfrac{b^3}{3}-0=\\tfrac{b^3}{3}$. È proprio il readout $A(b)$ del widget.',
        no: 'Serve una primitiva di $x^2$: è $\\tfrac{x^3}{3}$. Allora $\\int_0^b x^2\\,dx = \\tfrac{b^3}{3}-\\tfrac{0^3}{3}=\\tfrac{b^3}{3}$.',
      },
      {
        text: 'Con $b=2$, quanto vale l\'area sotto $f(x)=x^2$ da $0$ a $2$?',
        opts: ['$4$', '$\\dfrac{8}{3}$', '$8$', '$\\dfrac{4}{3}$'],
        correct: 1,
        ok: 'Esatto: $\\tfrac{b^3}{3}=\\tfrac{2^3}{3}=\\tfrac{8}{3}\\approx 2.67$. Lo stesso valore approssimato dalle somme di Riemann.',
        no: 'Usa $\\int_0^2 x^2\\,dx=\\tfrac{2^3}{3}=\\tfrac{8}{3}$. Il valore $8$ è $2^3$ senza dividere per $3$.',
      },
    ],
  },
}
