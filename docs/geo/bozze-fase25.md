# Bozze fase 25: copy proposals from the freshness check of 2026-12-10

**Status 2026-12-10: Giuseppe approved items 1 and 2 ("tutto il resto ok. Procedi"); built in T25.4, copy byte-identical to this file (script check). The text below is kept as the record of what was approved.**

Prepared 2026-12-10 from `docs/geo/evidence-2026-12-10/F1-freshness-2026-12-10.md`. Proposals only: no code was touched, nothing committed. Giuseppe approves every visible text before it is built. Notes are English, customer copy is Italian and sits between `<!-- copy:start -->` and `<!-- copy:end -->`.

Why this file exists: the 24-hour luce switch of delibera 58/2026/R/eel is now in application (from 1 December 2026), and the live guide `cambio-fornitore-luce-gas` does not say so. The sentence is not wrong, it is incomplete. Nothing else in the live guides was found wrong: the STG dates (1 April 2027, 31 March 2027) are unchanged and no extension has been adopted (see the evidence file). The December-2026 STG sentence (`fine-tutela-mercato-libero`, line 681) is still right today and will read as stale from January 2027: it is not part of this file (to be decided on 2027-01-11, per T19.5 section 3).

| # | Item | Visible? | Size | Priority |
|---|---|---|---|---|
| 1 | Cambio fornitore guide: rewrite the luce paragraph under "Quanto tempo ci vuole per il cambio?" | yes | 1 paragraph, 124 words (today 60) | 1 |
| 2 | Same guide: two extra entries in the "Fonti" list | yes (source list) | 2 links | 1 (goes with 1) |

Answer with the numbers you approve (for example: "1, 2"). After approval: bump `reviewedOn` for this guide only if the re-read of the cited pages is done (it was, on 2026-12-10), and update the date in `guides.test.ts` if it is hard-coded there.

---

## 1. Cambio fornitore: luce paragraph

**Where:** `app/src/content/seo/guides.ts`, guide `/guida/cambio-fornitore-luce-gas`, section "Quanto tempo ci vuole per il cambio?", second paragraph (the first paragraph, about the gas, stays unchanged).

**Current sentence (verbatim, line 179):**

> Per la luce ARERA ha approvato a marzo 2026 una procedura più rapida: la delibera 58/2026/R/eel prevede che la parte tecnica si svolga in 24 ore di un giorno lavorativo per i clienti domestici non morosi, e che l'intero cambio si concluda entro tre settimane al massimo. Prima di firmare chiedi al venditore quali tempi valgono per la tua pratica.

**Proposed:**

<!-- copy:start -->

Per la luce ARERA ha approvato a marzo 2026 una procedura più rapida con la delibera 58/2026/R/eel, che si applica dal 1 dicembre 2026. Per i clienti domestici non morosi la parte tecnica del cambio si svolge in 24 ore di un giorno lavorativo, e l'intero cambio si conclude entro tre settimane al massimo. Dal 1 dicembre 2026 il venditore con cui hai firmato il contratto inoltra prima una richiesta preliminare al Sistema Informativo Integrato, e ne vieni informato nella tua area personale del Portale Offerte, a cui accedi con SPID o CIE. Se non sono rispettate tutte le condizioni previste dalla delibera, il cambio segue la procedura ordinaria, più lunga. Prima di firmare chiedi al venditore quali tempi valgono per la tua pratica.

<!-- copy:end -->

**Words:** 124 (the new text is plain, no price, no phone, no ranking word, no personal name).

**What each part rests on** (all read on 2026-12-10; full quotes in the evidence file):

| Part of the new text | Source id | URL | Quote (max 15 words) |
|---|---|---|---|
| "approvato a marzo 2026", "24 ore di un giorno lavorativo", "domestici non morosi", "entro tre settimane" | FG 1.9 (kept) | https://www.arera.it/atti-e-provvedimenti/dettaglio/26/58-26 | "procedura tecnica ridotta a 24 ore di un giorno lavorativo" |
| "si applica dal 1 dicembre 2026" | new FG 8.1 | https://www.arera.it/fileadmin/allegati/docs/26/58-2026-R-eel.pdf (point 6 of the deliberation) | "trovino applicazione a decorrere dal 1° dicembre 2026" |
| richiesta preliminare al SII from 1 December, customer informed in the Portale Offerte personal area (SPID or CIE) | new FG 8.4 | https://www.ilportaleofferte.it/portaleOfferte/it/cambio-fornitore-energia-elettrica-gestore-gas-luce.page | "A partire dal 1° dicembre 2026 ogni venditore che abbia sottoscritto un contratto" |
| the system takes the requests from that date | new FG 8.3 | https://siiportale.acquirenteunico.it/-/avvio-preliminary-check-e-nuovo-switching-eel | "a partire dalle ore 08:00 del 01/12/2026" |
| "se non sono rispettate tutte le condizioni ... procedura ordinaria" | new FG 8.2 | https://www.arera.it/fileadmin/allegati/docs/26/58-2026-R-eel-ALLEGATO_A1.pdf (art. 7.1) | "non siano soddisfatte tutte le condizioni di cui al precedente comma 6.2" |

**What the new text deliberately does not say:** that every luce switch now takes 24 hours (the fast path needs domestic use, an active and not suspended point, no indemnity requests, and the consents of dispatching user and distributor; otherwise the ordinary request applies), any number of days for the ordinary path (not summarised from the act), and anything about gas (the delibera is for luce only and the gas atlante page still says one to two months). No ARERA consumer page or press release read says the 24-hour switch is "operating" in practice; the text says "si applica dal" and "inoltra", which is what the sources say (FG 8.5 stays UNVERIFIED).

**Check on the other sentences of the guide about switching times:** the intro ("Per il gas, secondo ARERA, servono di norma uno o due mesi") and the gas paragraph are unchanged and still match the ARERA gas atlante page. The description and the FAQ do not mention luce times, so nothing else needs to change.

---

## 2. Cambio fornitore: sources list

**Where:** same guide, `sources` array (today: `SRC_SWITCH_HOW, SRC_RECESSO_ELE, SRC_SWITCH_COST_ELE, SRC_RECESSO_GAS, SRC_SWITCH_INTERRUPT_GAS, SRC_SWITCH_TIME, SRC_DELIBERA_58, SRC_VULNERABLE, SRC_POD, SRC_PDR, SRC_PORTALE`).

The existing entry `SRC_DELIBERA_58` ("ARERA, delibera 58/2026/R/eel", the delibera page) stays. Add two links so that the new sentences have their source on the page.

<!-- copy:start -->

- [ARERA, delibera 58/2026/R/eel, Allegato A1](https://www.arera.it/fileadmin/allegati/docs/26/58-2026-R-eel-ALLEGATO_A1.pdf)
- [Portale Offerte, cambio fornitore energia elettrica](https://www.ilportaleofferte.it/portaleOfferte/it/cambio-fornitore-energia-elettrica-gestore-gas-luce.page)

<!-- copy:end -->

Source ids: new FG 8.2 and 8.4 (to be added to `docs/geo/fonti-guide.md`, text ready in the evidence file). The two URLs return HTTP 200 today.
