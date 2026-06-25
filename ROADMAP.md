# Roadmap — da prototipo ad app usabile

Obiettivo: trasformare il prototipo in un'app freemium reale e deployata.
Architettura decisa: **frontend statico + mini-backend** per verificare i pagamenti Ko-fi.

> **Insight chiave:** il problema più grande *non* è il pagamento — è il **contenuto**.
> Oggi c'è 1 lezione vera (derivate/tangente), 1 playground, 2 simulazioni, 3 domande.
> È una bellissima vetrina quasi vuota. Si monetizza qualcosa solo se prima c'è
> abbastanza da studiare. Le fasi sotto riflettono questa priorità: **prodotto prima,
> paywall dopo.**

---

## Stack consigliato

| Strato | Scelta | Perché |
|---|---|---|
| Frontend | **Vite + React + TypeScript** | Il componente DC è già React-shaped: porting quasi 1:1. |
| Disegno | Canvas 2D vanilla (già scritto) | La logica `_grid/_plot/_drawNeural/_drawChem` si riusa as-is. |
| Routing | Stato (già fatto) → `react-router` solo se servono URL condivisibili | YAGNI finché non servono deep-link. |
| Contenuti | Moduli TS/JSON → MDX se servirà testo ricco | Lezioni come dati, non come codice. |
| Persistenza | localStorage → **Supabase** (auth + Postgres) quando servono account | Free tier; dà auth *e* DB *e* edge function per Ko-fi. |
| Pagamenti | **Ko-fi** una-tantum + webhook | Webhook con `verification_token` → sblocco server-side. |
| Hosting | **Vercel** o Netlify | Statico + serverless function nello stesso deploy. |

---

## Fasi

### Fase 0 — Setup ✅ (oggi)
Repo + import del sorgente design (`design/`) + roadmap. **Fatto.**

### Fase 1 — Liberare il runtime ✅
Portare il prototipo fuori dall'editor di design, in un'app che gira da sola.
- [ ] Scaffold Vite + React + TS.
- [ ] `DCLogic` → componente React; `state` → `useState`/`useReducer`.
- [ ] Template inline → JSX; `<sc-if>/<sc-for>` → `&&`/`.map`.
- [ ] Canvas: portare i metodi `_*` in un modulo `canvas/` invariati.
- [ ] Deploy statico su Vercel.
- **Done quando:** le 5 schermate funzionano identiche al prototipo, su un URL pubblico, senza `support.js`.

### Fase 2 — Contenuto data-driven *(la fase che conta)* ✅
Trasformare lezioni/quiz/materie da hardcoded a dati.
- [ ] Schema contenuti: `Subject → Topic → { lesson, playground?, sim?, quiz }`.
- [ ] Estrarre l'unica lezione esistente nello schema, come riferimento.
- [ ] Render generico che consuma lo schema (niente più schermate cablate a mano).
- [ ] **Scrivere 8–12 argomenti reali** per ≥1 materia completa (es. Calcolo).
- **Done quando:** aggiungere un argomento = aggiungere un file dati, zero codice.

### Fase 3 — Identità & progresso
I dati utente oggi sono finti ("Giulia", 1240 xp). Renderli reali.
- [ ] Progresso/xp/streak/precisione in localStorage (utente anonimo).
- [ ] Account opzionale via magic-link (Supabase) per sync cross-device.
- **Done quando:** chiudi e riapri e ritrovi i tuoi progressi; opzionale login per portarli su un altro device.

### Fase 4 — Logica freemium (client)
Costruire le meccaniche, *simulando* lo sblocco (paywall finto ma completo).
- [ ] Definire l'unità monetizzata e i limiti free (→ decisioni aperte sotto).
- [ ] **Reward path:** timer per argomento + condizione di sblocco
      (padronanza ≥ soglia *e* tempo ≤ limite) → "sessione regalata".
- [ ] **Paywall UI:** schermata di blocco con le due vie (paga Ko-fi / guadagnala).
- **Done quando:** il flusso completo è giocabile end-to-end, ancora senza soldi veri.

### Fase 5 — Backend & Ko-fi (paywall vero)
Rendere lo sblocco non aggirabile.
- [ ] Funzione serverless che riceve il webhook Ko-fi e ne verifica il `verification_token`.
- [ ] Persistere "ha pagato" (Supabase): match per email o codice-licenza.
- [ ] Il client chiede al backend lo stato di sblocco (non si fida del localStorage).
- [ ] Reward: il "credito sessione" guadagnato è validato server-side (timer/score non falsificabili).
- **Done quando:** un pagamento Ko-fi reale sblocca davvero, e modificare il localStorage non basta.

### Fase 6 — Lancio
- [ ] Responsive mobile (il layout attuale è desktop-grid).
- [ ] Landing page + onboarding.
- [ ] Analytics minimi (conversione free→paid, completamento reward).

---

## Decisioni aperte (da chiudere alla prossima sessione)

Servono prima della Fase 4:

1. **Cos'è una "sessione"?** Un argomento intero (lezione+playground+quiz)? Un accesso a tempo? Una materia?
2. **Cosa è gratis vs a pagamento?** Es. 1 materia gratis e il resto bloccato? N sessioni/giorno? Le prime righe di ogni capitolo?
3. **Regola del reward:** soglia di padronanza (% quiz) + tempo limite. Quali valori? (Premiare *padronanza*, non solo velocità — evitare che si tiri a indovinare.)
4. **Prezzo Ko-fi** una-tantum.
5. **Account:** obbligatorio o anonimo finché non paghi/guadagni?

---

## Rischi noti

- **Contenuto = collo di bottiglia.** Scrivere lezioni di qualità è il lavoro vero e lento. Senza, il resto è inutile.
- **Reward gamificabile male.** Premiare la velocità incentiva il guessing → legare il premio al punteggio.
- **Sicurezza paywall.** Tutto ciò che vive solo nel client è aggirabile: la Fase 5 esiste per questo.
