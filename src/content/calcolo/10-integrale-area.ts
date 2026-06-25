import type { Topic } from '../types'

// L'integrale definito come area firmata sotto la curva, approssimata da
// somme di Riemann. Standard OpenStax Calculus Vol.1: area sotto x^2 su [0,2] = 8/3.
export const topic: Topic = {
  id: '10-integrale-area',
  title: "L'integrale come area sotto la curva",
  blurb: "L'integrale definito è l'area firmata tra la curva e l'asse, ottenuta come limite di somme di rettangoli.",
  blocks: [
    {
      kind: 'prose',
      text: "Quanta area c'è tra la curva di $f(x)=x^2$ e l'asse delle $x$, sul tratto da $0$ a $2$? Non c'è una formula geometrica pronta: la regione ha un lato curvo. L'idea è **approssimarla** con tanti rettangoli sottili e poi aumentarne il numero. Trascina lo slider $n$.",
    },
    {
      kind: 'viz',
      height: 360,
      chips: [
        { text: '$f(x)=x^2$', corner: 'tl', accent: 'lime' },
        { text: 'rettangoli (punto medio)', corner: 'tr', accent: 'orange' },
      ],
      viz: {
        type: 'riemann',
        f: (x) => x * x,
        a: 0,
        b: 2,
        domain: [-0.5, 2.5],
        range: [-0.5, 4.5],
        mode: 'mid',
        exact: 8 / 3,
        sliders: [{ id: 'n', label: 'n', min: 1, max: 60, step: 1, init: 8 }],
      },
    },
    {
      kind: 'prose',
      text: "Più rettangoli usi, meglio il loro profilo a gradini ricalca la curva: l'area totale si avvicina a un valore preciso, qui $\\tfrac{8}{3}\\approx 2{,}667$. Quel valore limite è l'**integrale definito**.",
    },
    {
      kind: 'tabs',
      tabs: [
        {
          label: 'Intuizione',
          blocks: [
            {
              kind: 'prose',
              text: "Dividi $[a,b]$ in $n$ fettine larghe uguali. Su ciascuna scegli un'altezza data dalla funzione e costruisci un rettangolo. Sommando le aree ottieni una **stima** dell'area sotto la curva: troppo larga o troppo stretta a seconda di dove leggi l'altezza. Stringendo le fettine l'errore si schiaccia a zero.",
            },
            {
              kind: 'callout',
              tone: 'info',
              title: 'Area firmata',
              text: "Dove $f(x)<0$ il rettangolo sta *sotto* l'asse e conta come area **negativa**. L'integrale non misura l'area geometrica, ma l'area *con segno*: ciò che sta sopra meno ciò che sta sotto.",
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'prose',
              text: 'Con passo $\\Delta x=\\frac{b-a}{n}$ e punti campione $x_i^*$ in ogni fettina, la **somma di Riemann** è:',
            },
            {
              kind: 'math',
              tex: 'S_n=\\sum_{i=1}^{n} f(x_i^{*})\\,\\Delta x',
              caption: "Somma delle aree dei rettangoli: base $\\Delta x$, altezza $f(x_i^{*})$.",
            },
            {
              kind: 'prose',
              text: "Se $f$ è continua su $[a,b]$, al crescere di $n$ queste somme convergono a un unico numero, **indipendente** dalla scelta dei punti campione (sinistra, destra o punto medio). Quel limite è l'integrale definito:",
            },
            {
              kind: 'math',
              tex: '\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^{n} f(x_i^{*})\\,\\Delta x',
              caption: "Il simbolo $\\int$ è una $S$ allungata: somma di infiniti contributi $f(x)\\,dx$.",
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'steps',
              title: 'Area sotto $x^2$ su $[0,2]$',
              steps: [
                { tex: '\\Delta x=\\frac{2-0}{n}=\\frac{2}{n}', note: 'Larghezza di ogni rettangolo.' },
                { tex: 'S_n=\\sum_{i=1}^{n}\\left(\\tfrac{2i}{n}\\right)^{2}\\cdot\\tfrac{2}{n}=\\frac{8}{n^{3}}\\sum_{i=1}^{n} i^{2}', note: 'Estremo destro: $x_i^{*}=\\tfrac{2i}{n}$.' },
                { tex: '\\sum_{i=1}^{n} i^{2}=\\frac{n(n+1)(2n+1)}{6}', note: 'Formula chiusa per la somma dei quadrati.' },
                { tex: 'S_n=\\frac{8}{n^{3}}\\cdot\\frac{n(n+1)(2n+1)}{6}=\\frac{4(n+1)(2n+1)}{3n^{2}}', note: 'Semplificando.' },
                { tex: '\\int_0^2 x^2\\,dx=\\lim_{n\\to\\infty} S_n=\\frac{8}{3}', note: "Il limite: i termini in $\\tfrac1n$ svaniscono." },
              ],
            },
            {
              kind: 'example',
              title: 'Risultato',
              text: "L'area firmata sotto $f(x)=x^2$ tra $0$ e $2$ vale esattamente:",
              result: '\\int_0^2 x^2\\,dx=\\frac{8}{3}',
            },
          ],
        },
      ],
    },
  ],
  quiz: {
    questions: [
      {
        text: "Che cosa rappresenta l'integrale definito $\\int_a^b f(x)\\,dx$?",
        opts: [
          "L'area firmata tra la curva e l'asse $x$ su $[a,b]$",
          'La pendenza della tangente in $a$',
          'Il valore massimo di $f$ su $[a,b]$',
          'La lunghezza della curva da $a$ a $b$',
        ],
        correct: 0,
        ok: "Esatto: è l'area con segno, cioè ciò che sta sopra l'asse meno ciò che sta sotto.",
        no: "La pendenza è la derivata. L'integrale definito è l'area *firmata* fra curva e asse sull'intervallo.",
      },
      {
        text: 'Aumentando il numero $n$ di rettangoli in una somma di Riemann, che cosa accade (per $f$ continua)?',
        opts: [
          "La somma diverge a infinito",
          "La somma converge al valore dell'integrale",
          'La somma resta costante',
          "La somma dipende sempre dalla scelta dei punti campione",
        ],
        correct: 1,
        ok: "Corretto: al limite $n\\to\\infty$ le somme convergono a $\\int_a^b f(x)\\,dx$, indipendentemente dai punti campione.",
        no: "Per una funzione continua i rettangoli si infittiscono e la somma converge proprio all'integrale.",
      },
      {
        text: 'Quanto vale $\\int_0^2 x^2\\,dx$?',
        opts: ['$\\dfrac{8}{3}$', '$4$', '$2$', '$\\dfrac{4}{3}$'],
        correct: 0,
        ok: 'Esatto: il limite delle somme di Riemann (o la primitiva $\\tfrac{x^3}{3}$) dà $\\tfrac{8}{3}\\approx 2{,}667$.',
        no: 'Con la primitiva $\\tfrac{x^3}{3}$: $\\tfrac{2^3}{3}-\\tfrac{0^3}{3}=\\tfrac{8}{3}$.',
      },
      {
        text: 'Se su una parte di $[a,b]$ la funzione è negativa, come conta quel tratto?',
        opts: [
          'Come area positiva, in valore assoluto',
          'Come area negativa, sottraendosi al totale',
          'Non viene contato',
          "Raddoppia l'area di quel tratto",
        ],
        correct: 1,
        ok: "Giusto: l'integrale è area *firmata*, quindi i tratti sotto l'asse si sottraggono.",
        no: "L'integrale è area con segno: dove $f<0$ il contributo è negativo e va sottratto.",
      },
    ],
  },
}
