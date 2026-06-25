import type { Topic } from '../types'

// TOPIC — Estremi locali: punti critici (f'=0) + test della derivata prima.
// Standard OpenStax Calculus Vol.1: cubica canonica x^3-3x con estremi in ±1.
export const topic: Topic = {
  id: '09-massimi-minimi',
  title: 'Massimi, minimi e punti critici',
  blurb: 'Dove la curva smette di salire e inizia a scendere: trova gli estremi locali annullando $f\'$ e studiandone il segno.',
  blocks: [
    {
      kind: 'prose',
      text: 'Trascina il punto lungo $f(x)=x^3-3x$. La retta tangente è **orizzontale** esattamente nei *punti critici*, dove $f\'(x)=0$: qui in $x=-1$ (massimo locale) e $x=1$ (minimo locale).',
    },
    {
      kind: 'viz',
      height: 360,
      chips: [
        { text: '$f(x)=x^3-3x$', corner: 'tl', accent: 'lime' },
        { text: 'tangente orizzontale negli estremi', corner: 'tr', accent: 'orange' },
      ],
      viz: {
        type: 'function-explorer',
        f: (x) => x * x * x - 3 * x,
        df: (x) => 3 * x * x - 3,
        domain: [-3, 3],
        range: [-4, 4],
        show: ['tangent', 'extrema'],
        sliders: [{ id: 'x0', label: 'x_0', min: -3, max: 3, step: 0.05, init: -1 }],
        readouts: [
          { label: "f'(x_0)", compute: (v) => 3 * v.x0 * v.x0 - 3, accent: 'orange' },
          { label: 'f(x_0)', compute: (v) => v.x0 * v.x0 * v.x0 - 3 * v.x0 },
        ],
        markers: [
          { x: -1, label: 'max', accent: 'lime' },
          { x: 1, label: 'min', accent: 'blue' },
        ],
      },
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'Idea chiave',
      text: 'In un estremo locale interno la pendenza si annulla: la tangente diventa piatta. Quindi cerca gli estremi tra i punti dove $f\'(x)=0$ (o dove $f\'$ non esiste).',
    },
    {
      kind: 'tabs',
      tabs: [
        {
          label: 'Intuizione',
          blocks: [
            {
              kind: 'prose',
              text: 'Immagina di camminare lungo la curva da sinistra a destra. Finché **sali**, $f\'>0$; quando **scendi**, $f\'<0$. Nel preciso istante in cui passi dalla salita alla discesa sei in cima a una collina: un *massimo locale*. Dove passi dalla discesa alla salita sei sul fondo di una valle: un *minimo locale*. In entrambi i casi, per un attimo, sei in piano: $f\'=0$.',
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'prose',
              text: 'Un punto $c$ è **critico** se $f\'(c)=0$ oppure $f\'(c)$ non esiste. Il teorema di Fermat garantisce che ogni estremo locale interno è un punto critico — ma non vale il viceversa.',
            },
            {
              kind: 'math',
              tex: "f'(c)=0 \\;\\;\\Longleftarrow\\;\\; c \\text{ estremo locale interno}",
              caption: 'I critici sono solo i candidati: vanno filtrati con il test del segno.',
            },
            {
              kind: 'callout',
              tone: 'warn',
              title: 'Attenzione',
              text: '$f\'(c)=0$ **non** basta. In $f(x)=x^3$ si ha $f\'(0)=0$ ma $0$ non è né massimo né minimo: è un flesso a tangente orizzontale.',
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'example',
              title: 'Il test della derivata prima',
              text: 'Per $f(x)=x^3-3x$ deriva: $f\'(x)=3x^2-3=3(x-1)(x+1)$. I critici sono $x=\\pm1$.',
              result: "f'(x)=3x^2-3",
            },
            {
              kind: 'steps',
              title: 'Studio del segno di $f\'$',
              steps: [
                { tex: "x<-1:\\quad f'(x)>0", note: 'la funzione **sale**.' },
                { tex: "-1<x<1:\\quad f'(x)<0", note: 'la funzione **scende**.' },
                { tex: "x>1:\\quad f'(x)>0", note: 'la funzione **sale** di nuovo.' },
              ],
            },
            {
              kind: 'prose',
              text: 'In $x=-1$ il segno passa da $+$ a $-$ → **massimo locale**, con $f(-1)=2$. In $x=1$ passa da $-$ a $+$ → **minimo locale**, con $f(1)=-2$.',
            },
            {
              kind: 'table',
              head: ['Intervallo', '$f\'$', '$f$'],
              rows: [
                ['$x<-1$', '$+$', 'crescente'],
                ['$x=-1$', '$0$', 'max locale'],
                ['$-1<x<1$', '$-$', 'decrescente'],
                ['$x=1$', '$0$', 'min locale'],
                ['$x>1$', '$+$', 'crescente'],
              ],
            },
          ],
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'info',
      title: 'Test della derivata prima — in breve',
      text: 'Trovati i critici, guarda come cambia il segno di $f\'$ attraversandoli: da $+$ a $-$ è **massimo**, da $-$ a $+$ è **minimo**, nessun cambio è **né max né min** (spesso un flesso).',
    },
  ],
  quiz: {
    questions: [
      {
        text: 'Cosa caratterizza un punto critico di $f$ dove $f$ è derivabile?',
        opts: ['$f(x)=0$', "$f'(x)=0$", "$f''(x)=0$", '$f(x)$ massima'],
        correct: 1,
        ok: 'Esatto: in un punto critico (con $f$ derivabile) la pendenza si annulla, $f\'(x)=0$, e la tangente è orizzontale.',
        no: 'Non è il valore $f(x)$ ma la *pendenza* a doversi annullare: un punto critico ha $f\'(x)=0$ (o $f\'$ non definita).',
      },
      {
        text: 'Per $f(x)=x^3-3x$ si ha $f\'(x)=3x^2-3$. Dove sono i punti critici?',
        opts: ['$x=0$', '$x=\\pm1$', '$x=\\pm3$', '$x=\\pm\\sqrt{3}$'],
        correct: 1,
        ok: 'Corretto: $3x^2-3=0 \\Rightarrow x^2=1 \\Rightarrow x=\\pm1$.',
        no: 'Risolvi $3x^2-3=0$: dividi per 3, $x^2=1$, quindi $x=\\pm1$.',
      },
      {
        text: 'Col test della derivata prima, $f\'$ passa da positiva a negativa in $x=c$. Cos\'è $c$?',
        opts: ['Un minimo locale', 'Un massimo locale', 'Un flesso', 'Un punto qualsiasi'],
        correct: 1,
        ok: 'Giusto: la funzione prima sale ($f\'>0$) poi scende ($f\'<0$), quindi $c$ è la cima: un **massimo locale**.',
        no: 'Salita poi discesa significa cima della collina: il passaggio $+\\to-$ di $f\'$ indica un **massimo** locale, non un minimo.',
      },
      {
        text: 'Perché $x=0$ non è un estremo di $f(x)=x^3$, pur essendo $f\'(0)=0$?',
        opts: [
          '$f\'$ non cambia segno attraversando $0$',
          'Perché $f(0)=0$',
          "Perché $f$ non è derivabile in $0$",
          'Perché la cubica non ha estremi',
        ],
        correct: 0,
        ok: 'Esatto: $f\'(x)=3x^2\\ge0$ resta positiva da entrambi i lati, non c\'è cambio di segno → flesso a tangente orizzontale, non un estremo.',
        no: 'Il punto chiave è il *segno* di $f\'$: per $x^3$ si ha $f\'(x)=3x^2\\ge0$ ovunque, quindi $f\'$ non cambia segno in $0$ e non c\'è estremo.',
      },
    ],
  },
}
