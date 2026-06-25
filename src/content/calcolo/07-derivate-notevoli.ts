import type { Topic } from '../types'

// TOPIC 07 — Derivate delle funzioni elementari.
// Ancorato a OpenStax Calculus Vol.1 (cap. 3.3 Derivative Rules, 3.5 Trig,
// 3.9 Derivatives of Exponential & Logarithmic): regola della potenza
// d/dx x^n = n x^(n-1), d/dx e^x = e^x, d/dx ln x = 1/x, d/dx sin x = cos x.
// param-plot interattivo sulla famiglia x^n + tabella delle derivate notevoli.
export const topic: Topic = {
  id: '07-derivate-notevoli',
  title: 'Derivate delle funzioni elementari',
  blurb: 'Il piccolo dizionario che serve sempre: potenze, esponenziali, logaritmi e funzioni trigonometriche, con le loro derivate.',
  blocks: [
    {
      kind: 'prose',
      text: 'Calcolare ogni derivata dal *limite del rapporto incrementale* è faticoso. Per fortuna le funzioni di base hanno derivate note: imparate queste, le combini con le regole e derivi quasi tutto. Cominciamo dalla più usata, la **regola della potenza**.',
    },
    {
      kind: 'math',
      tex: '\\frac{d}{dx}\\,x^{n} = n\\,x^{\\,n-1}',
      caption: "L'esponente scende davanti come fattore e si abbassa di uno.",
    },
    {
      kind: 'prose',
      text: 'Muovi lo slider $n$: la curva $y=x^{n}$ cambia forma e con lei la sua derivata. Per $n=1$ è una retta (pendenza costante $1$), per $n=2$ la parabola con derivata $2x$, per $n=3$ la cubica con derivata $3x^{2}$.',
    },
    {
      kind: 'viz',
      height: 360,
      chips: [
        { text: '$y=x^{n}$', corner: 'tl', accent: 'lime' },
        { text: 'regola della potenza', corner: 'br', accent: 'orange' },
      ],
      viz: {
        type: 'param-plot',
        build: (v) => (x) => Math.pow(x, v.n),
        domain: [-2, 2],
        range: [-4, 4],
        formula: '\\frac{d}{dx}\\,x^{n}=n\\,x^{\\,n-1}',
        sliders: [{ id: 'n', label: 'n', min: 1, max: 5, step: 1, init: 2 }],
        readouts: [
          { label: 'n', compute: (v) => v.n, accent: 'lime' },
          { label: 'esponente di x^{n-1}', compute: (v) => v.n - 1, accent: 'orange' },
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
              text: 'Ogni derivata di base risponde alla stessa domanda: *quanto cambia la funzione se sposto $x$ di pochissimo?* Il seno cresce dove il coseno è positivo, quindi la derivata del seno è il coseno. L\'esponenziale $e^{x}$ è speciale: cresce esattamente alla stessa velocità del suo valore, perciò è la derivata di se stesso.',
            },
          ],
        },
        {
          label: 'Formale',
          blocks: [
            {
              kind: 'math',
              tex: '\\frac{d}{dx}\\,x^{n}=n\\,x^{\\,n-1}, \\qquad \\frac{d}{dx}\\,e^{x}=e^{x}, \\qquad \\frac{d}{dx}\\,\\ln x=\\frac{1}{x}',
            },
            {
              kind: 'math',
              tex: '\\frac{d}{dx}\\,\\sin x=\\cos x, \\qquad \\frac{d}{dx}\\,\\cos x=-\\sin x',
              caption: 'Le quattro derivate che ricorrono ovunque.',
            },
          ],
        },
        {
          label: 'Esempio',
          blocks: [
            {
              kind: 'example',
              title: 'Regola della potenza con la radice',
              text: 'Anche le radici e i reciproci sono potenze: $\\sqrt{x}=x^{1/2}$. Applico la regola con $n=\\tfrac12$:',
              result: '\\frac{d}{dx}\\,x^{1/2}=\\tfrac12\\,x^{-1/2}=\\frac{1}{2\\sqrt{x}}',
            },
          ],
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: 'Da tenere a mente',
      text: 'La regola della potenza vale per **ogni** esponente reale $n$: interi, frazioni, negativi. Così $\\frac{1}{x}=x^{-1}$ ha derivata $-x^{-2}=-\\tfrac{1}{x^{2}}$.',
    },
    {
      kind: 'table',
      head: ['$f(x)$', "$f'(x)$"],
      rows: [
        ['$x^{n}$', '$n\\,x^{\\,n-1}$'],
        ['$c$ (costante)', '$0$'],
        ['$e^{x}$', '$e^{x}$'],
        ['$a^{x}$', '$a^{x}\\ln a$'],
        ['$\\ln x$', '$\\dfrac{1}{x}$'],
        ['$\\sin x$', '$\\cos x$'],
        ['$\\cos x$', '$-\\sin x$'],
        ['$\\tan x$', '$\\dfrac{1}{\\cos^{2}x}=\\sec^{2}x$'],
      ],
    },
    {
      kind: 'callout',
      tone: 'info',
      title: 'Segni da non confondere',
      text: 'La derivata del seno è il coseno (senza segno), ma quella del coseno porta il **meno**: $\\frac{d}{dx}\\cos x=-\\sin x$. Un classico errore d\'esame.',
    },
  ],
  quiz: {
    questions: [
      {
        text: 'Quanto vale $\\dfrac{d}{dx}\\sin x$?',
        opts: ['$\\cos x$', '$-\\cos x$', '$-\\sin x$', '$\\tan x$'],
        correct: 0,
        ok: 'Esatto: $\\frac{d}{dx}\\sin x=\\cos x$. Il seno cresce dove il coseno è positivo.',
        no: 'La derivata del seno è il coseno: $\\frac{d}{dx}\\sin x=\\cos x$. Il segno meno compare invece derivando il coseno.',
      },
      {
        text: 'Quali sono le derivate di $e^{x}$ e di $\\ln x$?',
        opts: [
          '$e^{x}$ e $\\dfrac{1}{x}$',
          '$x\\,e^{x-1}$ e $\\ln x$',
          '$e^{x}$ e $x$',
          '$e^{x-1}$ e $\\dfrac{1}{x^{2}}$',
        ],
        correct: 0,
        ok: 'Corretto: $e^{x}$ è la derivata di se stesso e $\\frac{d}{dx}\\ln x=\\frac{1}{x}$.',
        no: 'Sono $\\frac{d}{dx}e^{x}=e^{x}$ (derivata di se stesso) e $\\frac{d}{dx}\\ln x=\\frac{1}{x}$.',
      },
      {
        text: 'Usando la regola della potenza, quanto vale $\\dfrac{d}{dx}x^{5}$?',
        opts: ['$5x^{4}$', '$x^{4}$', '$5x^{6}$', '$4x^{5}$'],
        correct: 0,
        ok: 'Sì: $\\frac{d}{dx}x^{n}=n\\,x^{n-1}$, quindi con $n=5$ ottieni $5x^{4}$.',
        no: 'La regola è $\\frac{d}{dx}x^{n}=n\\,x^{n-1}$: l\'esponente $5$ scende davanti e si abbassa a $4$, cioè $5x^{4}$.',
      },
      {
        text: 'Qual è la derivata della costante $f(x)=7$?',
        opts: ['$0$', '$7$', '$1$', '$7x$'],
        correct: 0,
        ok: 'Esatto: una costante non varia, quindi la sua pendenza è sempre $0$.',
        no: 'Una funzione costante ha grafico orizzontale: non cambia mai, perciò la derivata è $0$.',
      },
    ],
  },
}
