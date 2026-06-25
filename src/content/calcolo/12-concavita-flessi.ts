import type { Topic } from '../types'

// Concavità e flessi via f''. Standard OpenStax Calculus Vol.1 (CC BY):
// f''>0 ⇒ concava verso l'alto, f''<0 ⇒ concava verso il basso;
// flesso dove f'' cambia segno. Esempio canonico: la cubica x^3, flesso in 0.
export const topic: Topic = {
  id: '12-concavita-flessi',
  title: 'Concavità e punti di flesso',
  blurb: 'La derivata seconda $f\'\'$ dice come si curva il grafico: verso l\'alto o verso il basso, e dove cambia.',
  blocks: [
    {
      kind: 'prose',
      text: 'La derivata prima $f\'$ dice se la funzione *sale* o *scende*. La derivata seconda $f\'\'$ dice come si **curva**: se il grafico tiene l\'acqua come una ciotola (concava verso l\'alto) o la rovescia come una cupola (concava verso il basso). Il punto in cui passa da una all\'altra è un **punto di flesso**.',
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'La regola in una riga',
      text: 'Dove $f\'\'(x)>0$ il grafico è **concavo verso l\'alto**; dove $f\'\'(x)<0$ è **concavo verso il basso**. Un **flesso** è un punto in cui $f\'\'$ *cambia segno*.',
    },
    {
      kind: 'prose',
      text: 'Trascina $x_0$ lungo la cubica $f(x)=x^3$. Guarda il valore di $f\'\'(x_0)=6x_0$: è negativo a sinistra di $0$ (cupola, concava giù) e positivo a destra (ciotola, concava su). In $x=0$ vale zero e cambia segno: lì c\'è il flesso.',
    },
    {
      kind: 'viz',
      height: 360,
      chips: [
        { text: '$f(x)=x^3$', corner: 'tl', accent: 'lime' },
        { text: 'flesso in $x=0$', corner: 'tr', accent: 'purple' },
      ],
      viz: {
        type: 'function-explorer',
        f: (x) => x * x * x,
        df: (x) => 3 * x * x,
        domain: [-2.5, 2.5],
        range: [-6, 6],
        show: ['inflection', 'tangent'],
        sliders: [{ id: 'x0', label: 'x_0', min: -2, max: 2, step: 0.05, init: -1 }],
        readouts: [
          { label: "f''(x_0)", compute: (v) => 6 * v.x0, accent: 'purple' },
          { label: 'f(x_0)', compute: (v) => v.x0 * v.x0 * v.x0 },
        ],
        markers: [{ x: 0, y: 0, label: '\\text{flesso}', accent: 'purple' }],
      },
    },
    {
      kind: 'table',
      head: ['Segno di $f\'\'(x)$', 'Concavità', 'Forma del grafico'],
      rows: [
        ['$f\'\'(x)>0$', 'verso l\'alto', 'ciotola $\\smile$'],
        ['$f\'\'(x)<0$', 'verso il basso', 'cupola $\\frown$'],
        ['$f\'\'(x)=0$ e cambia segno', 'flesso', 'cambio di curvatura'],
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
              text: 'Immagina di guidare lungo il grafico. La pendenza è $f\'$. Se sterzi sempre a *sinistra* la curva si apre verso l\'alto e $f\'$ cresce: $f\'\'>0$. Se sterzi a *destra* la curva si chiude verso il basso e $f\'$ cala: $f\'\'<0$. Il flesso è l\'istante in cui raddrizzi il volante e poi inizi a girare dall\'altra parte.',
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'prose',
              text: 'La concavità è il segno della **derivata della derivata**: $f\'\'=\\dfrac{d}{dx}\\,f\'$.',
            },
            {
              kind: 'math',
              tex: "f''(x)>0 \\;\\Rightarrow\\; \\text{concava in su}, \\qquad f''(x)<0 \\;\\Rightarrow\\; \\text{concava in giù}",
              caption: 'Test della derivata seconda per la concavità.',
            },
            {
              kind: 'callout',
              tone: 'warn',
              title: 'Attenzione',
              text: '$f\'\'(x_0)=0$ **non basta** per avere un flesso: $f\'\'$ deve anche *cambiare segno* attraversando $x_0$. Per $f(x)=x^4$ si ha $f\'\'(0)=0$ ma resta concava in su da entrambi i lati: nessun flesso.',
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'example',
              title: 'Il flesso di $f(x)=x^3$',
              text: 'Deriva due volte: $f\'(x)=3x^2$, poi $f\'\'(x)=6x$. La derivata seconda è negativa per $x<0$ e positiva per $x>0$, quindi cambia segno in $x=0$: lì c\'è il flesso.',
              result: "f''(x)=6x=0 \\;\\Rightarrow\\; x=0",
            },
            {
              kind: 'steps',
              title: 'Procedura generale',
              steps: [
                { tex: "\\text{1)}\\quad f''(x)", note: 'Calcola la derivata seconda.' },
                { tex: "\\text{2)}\\quad f''(x)=0", note: 'Trova i candidati: dove si annulla o non esiste.' },
                { tex: "\\text{3)}\\quad \\text{segno di } f'' \\text{ ai lati}", note: 'Se cambia segno, è un flesso.' },
              ],
            },
          ],
        },
      ],
    },
  ],
  quiz: {
    questions: [
      {
        text: 'Se $f\'\'(x)<0$ su un intervallo, in quell\'intervallo la funzione è:',
        opts: ['concava verso l\'alto', 'concava verso il basso', 'sempre crescente', 'sempre decrescente'],
        correct: 1,
        ok: 'Esatto: $f\'\'<0$ significa che la pendenza $f\'$ sta diminuendo, quindi il grafico è concavo verso il basso (cupola).',
        no: 'Il segno di $f\'\'$ governa la *concavità*, non la crescita. $f\'\'<0$ dà concavità verso il basso. La crescita dipende invece dal segno di $f\'$.',
      },
      {
        text: 'Che cosa caratterizza un punto di flesso?',
        opts: [
          '$f\'$ vale zero',
          '$f$ ha un massimo o un minimo',
          '$f\'\'$ cambia segno attraversando il punto',
          '$f$ vale zero',
        ],
        correct: 2,
        ok: 'Corretto: nel flesso la concavità si inverte, cioè $f\'\'$ passa da positiva a negativa o viceversa.',
        no: 'Un flesso è un cambio di *concavità*: serve che $f\'\'$ cambi segno. Massimi e minimi riguardano $f\'$, non $f\'\'$.',
      },
      {
        text: 'Per $f(x)=x^3$ si ha $f\'\'(x)=6x$. Dove si trova il flesso?',
        opts: ['in $x=1$', 'in $x=-1$', 'in $x=0$', 'non ha flessi'],
        correct: 2,
        ok: 'Sì: $6x$ si annulla in $x=0$ e cambia segno (negativa a sinistra, positiva a destra), quindi $x=0$ è un flesso.',
        no: '$f\'\'(x)=6x$ vale zero solo in $x=0$, e proprio lì cambia segno: il flesso della cubica è nell\'origine.',
      },
      {
        text: 'Per $f(x)=x^4$ risulta $f\'\'(0)=0$. È un punto di flesso?',
        opts: [
          'sì, perché $f\'\'$ si annulla',
          'no, perché $f\'\'$ non cambia segno',
          'sì, perché è anche un minimo',
          'non si può stabilire',
        ],
        correct: 1,
        ok: 'Esatto: $f\'\'(x)=12x^2\\ge 0$ ovunque, quindi resta concava in su da entrambi i lati. Annullarsi non basta: serve il cambio di segno.',
        no: 'Annullarsi non basta. $f\'\'(x)=12x^2$ è $\\ge 0$ su tutto: nessun cambio di segno in $0$, quindi è un minimo, non un flesso.',
      },
    ],
  },
}
