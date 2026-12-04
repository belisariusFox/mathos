# Mathos

> solo una prova, niente di più.

Piattaforma di studio matematico (e scientifico) interattiva. Lezioni con grafici
manipolabili, playground di funzioni, simulazioni animate, quiz con feedback.

Stato: **app reale, contenuto data-driven** (F2 completata). 12 lezioni di Calcolo,
4 widget interattivi, formule in KaTeX. Vedi [ROADMAP.md](ROADMAP.md).

## Avvio

```
npm install
npm run dev      # → http://localhost:5173
npm run build    # typecheck + bundle di produzione
```

## Modello (deciso)

Freemium con **due vie complementari**:
- **Ko-fi una-tantum** → scorciatoia "paga e sblocca".
- **Reward** → completi l'argomento entro il tempo (con padronanza) e la sessione è gratis.

Architettura: **app statica + mini-backend** per verificare il pagamento Ko-fi (F5).

## Struttura

- `src/content/` — lo schema (`types.ts`), il viz registry (`viz/`) e le lezioni (`calcolo/`). **Aggiungere un argomento = aggiungere un file dati.**
- `src/components/` — `BlockRenderer` (render generico delle lezioni), `Tex`/`RichText` (KaTeX).
- `src/canvas/draw.ts` — primitive di disegno pure (griglia, plot, explorer, Riemann).
- `src/screens/` — Dashboard, TopicList, Topic, Quiz, Playground (mathjs), Simulazioni.
- `ROADMAP.md` — piano in 6 fasi.

## Crediti

La trattazione degli argomenti di Calcolo è basata sullo standard di
**OpenStax — _Calculus_** (Rice University), rilasciato con licenza
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Contenuti adattati, non
riprodotti verbatim.
