import type { Topic } from '../types'

// 01 — Il limite, idea intuitiva. Ancorata a OpenStax Calculus Vol.1:
// esempio canonico lim_{x->0} (sin x)/x = 1, con tabella numerica bilaterale.
export const topic: Topic = {
  id: '01-limite-intuizione',
  title: 'Il limite: avvicinarsi senza arrivare',
  blurb: 'L\'idea di limite: dove tende $f(x)$ quando $x$ si avvicina a un punto, anche se lì la funzione non esiste.',
  blocks: [
    {
      kind: 'prose',
      text: 'A volte una funzione non è definita in un punto, eppure i suoi valori si addensano attorno a un numero ben preciso man mano che ci avviciniamo. Quel numero è il **limite**. La domanda chiave non è *"quanto vale $f$ nel punto?"* ma *"verso cosa tende $f$ avvicinandoci al punto?"*.',
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'Caso guida',
      text: 'Studiamo $f(x)=\\dfrac{\\sin x}{x}$ vicino a $x=0$. Lì $f$ **non è definita** (verrebbe $\\tfrac{0}{0}$), ma vedremo che $f(x)$ si avvicina a $1$.',
    },
    {
      kind: 'prose',
      text: 'Il modo più diretto per *vedere* un limite è una **tabella numerica**: scegliamo valori di $x$ sempre più vicini a $0$, da sinistra e da destra, e leggiamo $f(x)$.',
    },
    {
      kind: 'viz',
      height: 300,
      caption: 'Da entrambi i lati $\\frac{\\sin x}{x}$ si schiaccia verso $1$: il limite vale $1$.',
      chips: [
        { text: '$x\\to 0^-$ e $x\\to 0^+$', corner: 'tl', accent: 'blue' },
        { text: 'tende a $1$', corner: 'tr', accent: 'orange' },
      ],
      viz: {
        type: 'limit-table',
        f: (x) => Math.sin(x) / x,
        approach: 0,
        side: 'both',
        hs: [1, 0.5, 0.1, 0.01, 0.001],
      },
    },
    {
      kind: 'prose',
      text: 'Più stringiamo $x$ verso $0$, più $f(x)$ si stringe verso $1$, da destra e da sinistra. Scriviamo questo fatto così:',
    },
    {
      kind: 'math',
      tex: '\\lim_{x\\to 0}\\frac{\\sin x}{x}=1',
      caption: 'Il limite è $1$ anche se $f(0)$ non esiste.',
    },
    {
      kind: 'viz',
      height: 360,
      caption: 'Il grafico ha un “buco” in $x=0$ (cerchietto vuoto), ma la curva passa proprio per quota $1$.',
      chips: [
        { text: '$f(x)=\\frac{\\sin x}{x}$', corner: 'tl', accent: 'lime' },
        { text: 'buco in $x=0$', corner: 'br', accent: 'orange' },
      ],
      viz: {
        type: 'function-explorer',
        f: (x) => Math.sin(x) / x,
        domain: [-8, 8],
        range: [-0.5, 1.5],
        markers: [{ x: 0, y: 1, label: 'L=1', accent: 'orange' }],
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
              text: 'Immagina di camminare lungo il grafico avvicinandoti a $x=0$. Non importa se in quel punto manca un mattone della strada: tu vedi *dove stavi andando*. Da sinistra puntavi verso $1$, da destra puntavi verso $1$. La destinazione comune è il limite.',
            },
            {
              kind: 'callout',
              tone: 'info',
              text: 'Il limite descrive il **comportamento vicino** al punto, non il valore **nel** punto. I due possono coincidere, differire, o uno dei due può mancare.',
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'prose',
              text: 'Diciamo che $\\lim_{x\\to c}f(x)=L$ se possiamo rendere $f(x)$ vicino a $L$ quanto vogliamo, pur di prendere $x$ abbastanza vicino a $c$ (ma $x\\neq c$).',
            },
            {
              kind: 'math',
              tex: '\\lim_{x\\to c}f(x)=L',
              caption: 'Si legge: “il limite di $f(x)$ per $x$ che tende a $c$ è $L$”.',
            },
            {
              kind: 'prose',
              text: 'Perché il limite esista serve l’accordo dei **due lati**: il limite sinistro e quello destro devono dare lo stesso valore.',
            },
            {
              kind: 'math',
              tex: '\\lim_{x\\to c^-}f(x)=\\lim_{x\\to c^+}f(x)=L',
              caption: 'Condizione di esistenza del limite bilaterale.',
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'example',
              title: 'Stima dalla tabella',
              text: 'Per $f(x)=\\dfrac{\\sin x}{x}$: con $x=0{,}1$ si ha $f\\approx 0{,}9983$; con $x=0{,}01$ si ha $f\\approx 0{,}99998$. I valori salgono verso $1$ e lo stesso accade da sinistra. Quindi:',
              result: '\\lim_{x\\to 0}\\frac{\\sin x}{x}=1',
            },
            {
              kind: 'callout',
              tone: 'warn',
              text: 'Attenzione: $f(0)$ resta **non definita**. La tabella stima il limite, non “riempie” il buco.',
            },
          ],
        },
      ],
    },
  ],
  quiz: {
    questions: [
      {
        text: 'Una tabella mostra $f(x)\\to 0{,}999\\to 0{,}99998$ avvicinandosi a $x=0$ da entrambi i lati. Qual è la stima più ragionevole di $\\lim_{x\\to 0}f(x)$?',
        opts: ['$0$', '$1$', 'Non esiste', '$0{,}99998$'],
        correct: 1,
        ok: 'Esatto: i valori si addensano verso $1$ da entrambi i lati, quindi il limite stimato è $1$.',
        no: 'I valori crescono verso $1$ da sinistra e da destra: la tabella non si ferma all’ultimo numero scritto, indica la tendenza. Il limite è $1$.',
      },
      {
        text: 'La funzione $f(x)=\\dfrac{\\sin x}{x}$ non è definita in $x=0$. Cosa possiamo dire del limite $\\lim_{x\\to 0}f(x)$?',
        opts: [
          'Non può esistere, perché $f(0)$ non esiste',
          'Esiste e vale $1$',
          'Vale $0$ perché $\\sin 0 = 0$',
          'Vale $+\\infty$',
        ],
        correct: 1,
        ok: 'Corretto: il limite riguarda i valori **vicino** a $0$, non in $0$. Lì $f$ tende a $1$.',
        no: 'Il limite non chiede il valore nel punto: descrive verso cosa tende $f$ avvicinandosi. Qui tende a $1$, pur essendo $f(0)$ indefinita.',
      },
      {
        text: 'Qual è il valore di $\\lim_{x\\to 0}\\dfrac{\\sin x}{x}$?',
        opts: ['$0$', '$1$', '$\\dfrac{\\pi}{2}$', 'Non esiste'],
        correct: 1,
        ok: 'Sì: è il limite notevole $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$.',
        no: 'È un limite notevole: $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$. Vicino a $0$ il seno e il suo argomento quasi coincidono.',
      },
      {
        text: 'Quando possiamo affermare che $\\lim_{x\\to c}f(x)=L$ esiste?',
        opts: [
          'Quando $f(c)=L$',
          'Quando il limite sinistro e quello destro valgono entrambi $L$',
          'Quando $f$ è definita in $c$',
          'Quando $f$ è crescente vicino a $c$',
        ],
        correct: 1,
        ok: 'Esatto: serve l’accordo dei due lati, $\\lim_{x\\to c^-}f=\\lim_{x\\to c^+}f=L$.',
        no: 'Non serve che $f$ sia definita in $c$: serve che i limiti destro e sinistro coincidano sullo stesso valore $L$.',
      },
    ],
  },
}
