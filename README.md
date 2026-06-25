# Mathos

Piattaforma di studio matematico (e scientifico) interattiva. Lezioni con grafici
manipolabili, playground di funzioni, simulazioni animate, quiz con feedback.

Stato: **prototipo di design importato** (`design/`). Da trasformare in app reale,
freemium. Vedi [ROADMAP.md](ROADMAP.md).

## Modello (deciso)

Freemium con **due vie complementari**:
- **Ko-fi una-tantum** → scorciatoia "paga e sblocca".
- **Reward** → completi l'argomento entro il tempo (con padronanza) e la sessione è gratis.

Architettura scelta: **app reale + mini-backend** per verificare il pagamento Ko-fi
(paywall non aggirabile).

## Struttura

- `design/` — sorgente importata da Claude Design (riferimento, non produzione).
- `ROADMAP.md` — piano per rendere il software utilizzabile.
