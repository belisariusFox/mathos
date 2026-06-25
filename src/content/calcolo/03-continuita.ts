import type { Topic } from '../types'

// TOPIC 03 — Continuità come lim_{x->c} f(x) = f(c) e classificazione delle
// discontinuità (eliminabile / a salto / infinita). Ancorato a OpenStax
// "Calculus" Vol.1, §2.4 (definizione di continuità e tipi di discontinuità),
// riletto con voce Mathos. Esempio canonico a tratti con salto in x=1.
export const topic: Topic = {
  id: '03-continuita',
  title: 'Funzioni continue e discontinuità',
  blurb: 'Una funzione è continua dove il limite coincide col valore: $\\lim_{x\\to c} f(x)=f(c)$. Quando non accade, la discontinuità ha un tipo.',
  blocks: [
    {
      kind: 'prose',
      text: 'Idea guida: una funzione è **continua** in un punto se puoi disegnarla *senza staccare la penna*. Formalmente, ciò che il grafico promette avvicinandosi a $c$ (il limite) deve essere proprio il valore che la funzione assume in $c$.',
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'Definizione',
      text: '$f$ è continua in $c$ quando valgono **tutte e tre** queste condizioni: 1) $f(c)$ esiste; 2) $\\lim_{x\\to c} f(x)$ esiste; 3) i due coincidono, cioè $\\lim_{x\\to c} f(x)=f(c)$. Se una sola salta, c\'è una discontinuità.',
    },
    {
      kind: 'prose',
      text: 'La funzione qui sotto è definita *a tratti*: $f(x)=x^2$ prima di $1$ e $f(x)=x+1$ da $1$ in poi. Avvicinandoti a $x=1$ da sinistra il grafico punta a $1$, da destra parte da $2$: i due lati non si incontrano. È un **salto**.',
    },
    {
      kind: 'viz',
      height: 360,
      caption: 'A $x=1$ il limite sinistro vale $1$, il destro vale $2$: la curva si spezza.',
      chips: [
        { text: '$x<1:\\ x^2$', corner: 'tl', accent: 'lime' },
        { text: '$x\\ge 1:\\ x+1$', corner: 'tr', accent: 'orange' },
        { text: 'salto in $x=1$', corner: 'br', accent: 'purple' },
      ],
      viz: {
        type: 'function-explorer',
        f: (x) => (x < 1 ? x * x : x + 1),
        domain: [-2, 3],
        range: [-1, 5],
        markers: [
          { x: 1, y: 1, label: '\\lim_{x\\to 1^-}=1', accent: 'lime' },
          { x: 1, y: 2, label: 'f(1)=2', accent: 'orange' },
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
              text: 'Immagina di camminare lungo il grafico verso $x=c$. Se arrivando da sinistra e da destra finisci **nello stesso punto**, e quel punto è davvero segnato sul grafico, sei continuo: niente buchi, niente scalini, niente muri. Ogni modo in cui questo fallisce dà un *tipo* di discontinuità.',
            },
            {
              kind: 'prose',
              text: 'Tre fallimenti tipici: un **buco** in un punto (eliminabile), uno **scalino** tra i due lati (salto), un **muro** verticale dove il grafico esplode (infinita).',
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'math',
              tex: '\\lim_{x\\to c} f(x)=f(c)',
              caption: 'Continuità in $c$: limite e valore coincidono.',
            },
            {
              kind: 'prose',
              text: 'Equivalente con i limiti laterali: serve $\\lim_{x\\to c^-} f(x)=\\lim_{x\\to c^+} f(x)=f(c)$. Una funzione è continua su un intervallo se lo è in **ogni** suo punto. Polinomi, $\\sin$, $\\cos$ ed $e^x$ sono continui ovunque; una funzione razionale è continua tranne dove il denominatore si annulla.',
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'steps',
              title: 'La nostra $f$ a tratti in $x=1$',
              steps: [
                { tex: '\\lim_{x\\to 1^-} f(x)=\\lim_{x\\to 1^-} x^2 = 1', note: 'Da sinistra usi il ramo $x^2$.' },
                { tex: '\\lim_{x\\to 1^+} f(x)=\\lim_{x\\to 1^+} (x+1) = 2', note: 'Da destra usi il ramo $x+1$.' },
                { tex: '1 \\ne 2 \\;\\Rightarrow\\; \\lim_{x\\to 1} f(x)\\ \\text{non esiste}', note: 'I limiti laterali differiscono: discontinuità **a salto**.' },
              ],
            },
          ],
        },
      ],
    },
    {
      kind: 'prose',
      text: 'Quando $f$ non è continua in $c$, classifichiamo il *modo* in cui fallisce. I casi standard sono tre.',
    },
    {
      kind: 'table',
      head: ['Tipo', 'Cosa succede', 'Esempio'],
      rows: [
        [
          '**Eliminabile** (buco)',
          'Il limite $\\lim_{x\\to c} f(x)$ esiste finito, ma $f(c)$ manca o è diverso. Ridefinendo $f(c)$ si "tappa" il buco.',
          '$f(x)=\\dfrac{x^2-1}{x-1}$ in $x=1$: limite $2$, ma $f(1)$ non definita.',
        ],
        [
          '**A salto**',
          'I limiti laterali esistono ma sono diversi: $\\lim_{x\\to c^-}\\ne \\lim_{x\\to c^+}$. Niente ridefinizione la sistema.',
          'La nostra $f$ a tratti in $x=1$: lato sinistro $1$, destro $2$.',
        ],
        [
          '**Infinita**',
          'Almeno un limite laterale tende a $\\pm\\infty$: c\'è un asintoto verticale.',
          '$f(x)=\\dfrac{1}{x}$ in $x=0$: $\\lim_{x\\to 0^+}=+\\infty$, $\\lim_{x\\to 0^-}=-\\infty$.',
        ],
      ],
    },
    {
      kind: 'callout',
      tone: 'info',
      title: 'Regola pratica per le razionali',
      text: 'Una funzione razionale $\\frac{P(x)}{Q(x)}$ è continua ovunque tranne dove $Q(x)=0$. In quei punti: se anche $P$ si annulla e il fattore si **semplifica**, la discontinuità è eliminabile (buco); se resta nel denominatore, è **infinita** (asintoto verticale).',
    },
  ],
  quiz: {
    questions: [
      {
        text: 'Quale condizione esprime esattamente la continuità di $f$ in $c$?',
        opts: [
          '$\\lim_{x\\to c} f(x)=f(c)$',
          '$f(c)=0$',
          "$f'(c)$ esiste",
          '$\\lim_{x\\to c} f(x)=0$',
        ],
        correct: 0,
        ok: 'Esatto: il limite per $x\\to c$ deve esistere e valere proprio $f(c)$.',
        no: 'La continuità non richiede che $f$ o la sua derivata si annullino: richiede $\\lim_{x\\to c} f(x)=f(c)$.',
      },
      {
        text: 'Per $f(x)=x^2$ se $x<1$ e $f(x)=x+1$ se $x\\ge 1$, che discontinuità c\'è in $x=1$?',
        opts: ['Eliminabile', 'A salto', 'Infinita', 'Nessuna: è continua'],
        correct: 1,
        ok: 'Corretto: i limiti laterali valgono $1$ e $2$, diversi e finiti → salto.',
        no: 'I limiti laterali ($1$ e $2$) esistono finiti ma diversi: è una discontinuità a salto, non eliminabile né infinita.',
      },
      {
        text: 'In $x=1$ la funzione $f(x)=\\dfrac{x^2-1}{x-1}$ ha una discontinuità di tipo...',
        opts: ['Infinita', 'A salto', 'Eliminabile', 'Nessuna'],
        correct: 2,
        ok: 'Sì: si semplifica in $x+1$, il limite vale $2$, ma $f(1)$ non è definita → buco eliminabile.',
        no: 'Il fattore $(x-1)$ si semplifica: $\\frac{x^2-1}{x-1}=x+1$ per $x\\ne 1$. Il limite esiste ($2$) ma $f(1)$ manca: è eliminabile.',
      },
      {
        text: 'Dove è discontinua la razionale $f(x)=\\dfrac{x+2}{x^2-9}$?',
        opts: [
          'In $x=2$',
          'In $x=3$ e $x=-3$',
          'In nessun punto: è continua ovunque',
          'In $x=9$',
        ],
        correct: 1,
        ok: 'Esatto: $x^2-9=0$ per $x=\\pm 3$, dove il denominatore si annulla (e il numeratore no) → asintoti verticali.',
        no: 'Una razionale è discontinua dove il denominatore si annulla: $x^2-9=0$ dà $x=3$ e $x=-3$.',
      },
    ],
  },
}
