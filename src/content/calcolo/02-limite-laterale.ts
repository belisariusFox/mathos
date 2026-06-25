import type { Topic } from '../types'

// Limiti laterali: la funzione a gradino f(x) = -1 per x<0, +1 per x>=0.
// Mostra che sx != dx => il limite bilatero NON esiste. Standard OpenStax Calc Vol.1.
export const topic: Topic = {
  id: '02-limite-laterale',
  title: 'Limite destro e limite sinistro',
  blurb: 'Avvicinarsi a un punto da sinistra o da destra: quando i due limiti coincidono il limite bilatero esiste, altrimenti no.',
  blocks: [
    {
      kind: 'prose',
      text: 'Finora ci siamo avvicinati a un punto *da entrambi i lati* insieme. Ma possiamo arrivarci anche **da una sola direzione**: da sinistra (valori più piccoli) o da destra (valori più grandi). A volte la funzione fa una cosa diversa nei due casi.',
    },
    {
      kind: 'prose',
      text: 'Guarda il **gradino** $f(x)=\\begin{cases}-1 & x<0\\\\ +1 & x\\ge 0\\end{cases}$. Avvicinandoti a $0$ da sinistra la funzione vale $-1$; da destra vale $+1$. C\'è un *salto*.',
    },
    {
      kind: 'viz',
      height: 340,
      caption: 'Il salto in $x=0$: la curva passa di colpo da $-1$ a $+1$.',
      chips: [
        { text: 'da sinistra $\\to -1$', corner: 'bl', accent: 'blue' },
        { text: 'da destra $\\to +1$', corner: 'tr', accent: 'orange' },
      ],
      viz: {
        type: 'function-explorer',
        f: (x) => (x < 0 ? -1 : 1),
        df: () => 0,
        domain: [-3, 3],
        range: [-2, 2],
        markers: [
          { x: 0, y: -1, label: '\\text{sx}', accent: 'blue' },
          { x: 0, y: 1, label: '\\text{dx}', accent: 'orange' },
        ],
      },
    },
    {
      kind: 'math',
      tex: '\\lim_{x\\to c^-}f(x)\\qquad\\text{e}\\qquad\\lim_{x\\to c^+}f(x)',
      caption: 'Il segno $-$ significa "da sinistra", il segno $+$ significa "da destra".',
    },
    {
      kind: 'tabs',
      tabs: [
        {
          label: 'Intuizione',
          blocks: [
            {
              kind: 'prose',
              text: 'Immagina di camminare lungo la curva verso $x=c$. Se arrivi **da sinistra**, leggi il valore a cui ti avvicini: è il *limite sinistro*. Se arrivi **da destra**, leggi l\'altro: il *limite destro*. Se i due numeri coincidono, la curva non ha sorprese in $c$ e il limite "normale" (bilatero) è quel numero. Se invece sono diversi, c\'è un salto e il limite bilatero **non esiste**.',
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'math',
              tex: '\\lim_{x\\to c}f(x)=L \\iff \\lim_{x\\to c^-}f(x)=L \\ \\text{ e }\\ \\lim_{x\\to c^+}f(x)=L',
              caption: 'Il limite bilatero esiste se e solo se i due limiti laterali esistono e sono uguali.',
            },
            {
              kind: 'prose',
              text: 'Quindi servono **tre** condizioni: il limite sinistro esiste, il destro esiste e i due **coincidono**. Basta che uno solo manchi, o che siano diversi, perché $\\lim_{x\\to c}f(x)$ non esista.',
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'example',
              title: 'Il gradino in $x=0$',
              text: 'Sul nostro $f$: avvicinandoci da sinistra otteniamo sempre $-1$, da destra sempre $+1$. I due limiti laterali esistono ma sono **diversi**, quindi il bilatero non esiste:',
              result: '\\lim_{x\\to 0^-}f(x)=-1\\ne 1=\\lim_{x\\to 0^+}f(x)',
            },
          ],
        },
      ],
    },
    {
      kind: 'prose',
      text: 'Le due tabelle qui sotto confermano numericamente la lettura del grafico: a sinistra i valori restano inchiodati a $-1$, a destra a $+1$.',
    },
    {
      kind: 'viz',
      height: 300,
      caption: 'Limite **sinistro**: $h<0$, ci avviciniamo a $0$ da valori negativi.',
      chips: [{ text: '$x\\to 0^-$', corner: 'tl', accent: 'blue' }],
      viz: {
        type: 'limit-table',
        f: (x) => (x < 0 ? -1 : 1),
        approach: 0,
        side: 'left',
      },
    },
    {
      kind: 'viz',
      height: 300,
      caption: 'Limite **destro**: $h>0$, ci avviciniamo a $0$ da valori positivi.',
      chips: [{ text: '$x\\to 0^+$', corner: 'tr', accent: 'orange' }],
      viz: {
        type: 'limit-table',
        f: (x) => (x < 0 ? -1 : 1),
        approach: 0,
        side: 'right',
      },
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'Regola d\'oro',
      text: 'Il limite bilatero **esiste solo quando sinistro e destro coincidono**. Quando vedi un salto nel grafico, sai già che il limite in quel punto non esiste.',
    },
    {
      kind: 'callout',
      tone: 'info',
      title: 'Attenzione al valore in $c$',
      text: 'I limiti laterali guardano *come ci si avvicina* a $c$, non quanto vale $f(c)$. Il nostro $f(0)=+1$ per definizione, ma questo non rende il limite bilatero uguale a $1$: da sinistra si tende comunque a $-1$.',
    },
  ],
  quiz: {
    questions: [
      {
        text: 'Per il gradino $f$, quanto vale $\\lim_{x\\to 0}f(x)$ (limite bilatero)?',
        opts: ['$-1$', '$+1$', '$0$', 'Non esiste'],
        correct: 3,
        ok: 'Esatto: limite sinistro $-1$ e destro $+1$ sono diversi, quindi il bilatero non esiste.',
        no: 'I due limiti laterali valgono $-1$ (sx) e $+1$ (dx): essendo diversi, il limite bilatero non esiste.',
      },
      {
        text: 'Leggendo il salto del grafico, quanto vale $\\lim_{x\\to 0^-}f(x)$?',
        opts: ['$-1$', '$+1$', '$0$', 'Non esiste'],
        correct: 0,
        ok: 'Corretto: avvicinandosi da sinistra (valori negativi) la funzione vale costantemente $-1$.',
        no: 'Da sinistra significa $x<0$: lì $f$ vale sempre $-1$, quindi il limite sinistro è $-1$.',
      },
      {
        text: 'Una funzione $g$ ha $\\lim_{x\\to c^-}g(x)=3$ e $\\lim_{x\\to c^+}g(x)=3$. Cosa puoi concludere?',
        opts: [
          'Il limite bilatero non esiste',
          '$\\lim_{x\\to c}g(x)=3$',
          'Serve sapere il valore $g(c)$ per decidere',
          '$\\lim_{x\\to c}g(x)=6$',
        ],
        correct: 1,
        ok: 'Esatto: sinistro e destro coincidono ($=3$), quindi il limite bilatero esiste e vale $3$.',
        no: 'Quando i due limiti laterali sono uguali a $3$, il bilatero esiste e vale proprio $3$ (indipendentemente da $g(c)$).',
      },
      {
        text: 'Quale condizione garantisce che $\\lim_{x\\to c}f(x)$ esista?',
        opts: [
          'Che $f$ sia definita in $c$',
          'Che il limite sinistro esista',
          'Che limite sinistro e destro esistano e siano uguali',
          'Che il grafico abbia un salto in $c$',
        ],
        correct: 2,
        ok: 'Corretto: il bilatero esiste se e solo se i due laterali esistono e coincidono.',
        no: 'La condizione necessaria e sufficiente è che entrambi i limiti laterali esistano e siano uguali. Un salto, anzi, lo impedisce.',
      },
    ],
  },
}
