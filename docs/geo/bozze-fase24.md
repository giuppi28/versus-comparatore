# Bozze fase 24: copy proposals for the next SEO/GEO round (nothing is built)

**Approved by Giuseppe on 2026-11-23: items 1B, 2, 3, 5a, 5b** (his answer: "1B, 2, 3, 5a, 5b"). Not approved, do not build: 1A, 4, 4b, 5c. The approved copy between the `copy:start` / `copy:end` markers is built character for character.

Prepared 2026-11-23. Proposals only: no code was touched, nothing committed. Giuseppe approves every visible text before it is built. Notes are English, customer copy is Italian and sits between `<!-- copy:start -->` and `<!-- copy:end -->`.

Answer with the numbers you approve (for example: "1B, 2, 3, 4, 5b"). Priority: 1 = do first, 5 = skip unless you want it. "Visible" = changes text a visitor sees on a page (title and description are search-result text, not page text).

| # | Item | Visible? | Size | Priority |
|---|---|---|---|---|
| 1A | Home: one extra explainer block with the target-phrase variants (alternative to 1B) | yes | 1 block, 82 words | 4 |
| 1B | Home: 2 extra FAQ rows with the variants (rows 16 and 17); **recommended instead of 1A** | yes | 2 rows, 118 words | 1 |
| 2 | Home: "Chi c'è dietro VERSUS" block (company data, how VERSUS is paid, coverage) | yes | 1 block, 78 words | 2 |
| 3 | New guide `/guida/glossario-luce-gas` (16 entries, 4 FAQ rows) plus footer label "Glossario" | yes (new indexable page, footer row) | about 1,000 words | 2 |
| 4 | Voltura guide: comparison table under the existing H2 "Differenza tra voltura e subentro" | yes (needs a table feature in the page template) | 6 rows (7th optional), about 230-260 words | 3 |
| 4b | Mirror the table in the subentro guide | yes | - | 5 (not recommended, see section 4) |
| 5a | Voltura guide: new meta description (title stays) | no (search-result text) | 140 characters | 3 |
| 5b | Subentro guide: new title and meta description ("subentro gas e luce") | no (search-result text) | 55 and 130 characters | 2 |
| 5c | Come-scegliere guide: one extra FAQ row on "offerta luce e gas insieme o separate" (optional, beyond the brief) | yes | 1 row, 58 words | 4 |
| 5d | All other titles and descriptions: keep | no | - | - |

Home FAQ goes from 15 to 17 rows if 1B is approved (builder must update the FAQ count in the tests, in the FAQPage JSON-LD and in `/llms-full.txt`, which follow `faq.ts`). 1A and 1B are alternatives: take one.

Two newly verified source blocks were added to `docs/geo/fonti-guide.md` as section 7 (FG 7.1 to 7.12, ARERA glossary pages read on 2026-11-23). They unlock the kWh, potenza impegnata, Smc reference conditions and consumo annuo entries that the 2026-11-10 analysis had to leave out. Still left out: any kWh per Smc conversion, where POD/PDR are printed on the bill, the 23 euro figure, and any euro amount.

---

## 1. Home: variants of the target phrase

Words to place naturally: "confronto tariffe luce e gas", "comparatore gas", "comparatore luce", "confrontare le tariffe". The home today has none of them (D-content 4a). Give both options below; take one.

### 1A. One extra block in the home explainer (option, not recommended)

**Where:** `app/src/components/page1/explainer.ts`, a new entry of `EXPLAINER_BLOCKS` right after "Quali offerte confrontiamo" (or, shorter, the paragraph alone appended to that block).

<!-- copy:start -->

**Comparatore luce, comparatore gas o tutti e due**

Il confronto tariffe luce e gas di VERSUS funziona anche per una sola fornitura: puoi usarlo come comparatore luce, come comparatore gas o per confrontare le tariffe di luce e gas insieme. Indichi se la fornitura è per la casa o per la partita IVA, inserisci i consumi e per ogni offerta vedi una stima della spesa mensile, IVA esclusa. Confrontiamo le offerte dei venditori con cui collaboriamo, non tutte quelle disponibili sul mercato.

<!-- copy:end -->

| Sentence | Fact ids |
|---|---|
| Il confronto tariffe luce e gas di VERSUS funziona anche per una sola fornitura: puoi usarlo come comparatore luce, come comparatore gas o per confrontare le tariffe di luce e gas insieme. | CF "Service" (luce, gas, luce + gas); same choice as live explainer intro |
| Indichi se la fornitura è per la casa o per la partita IVA, inserisci i consumi e per ogni offerta vedi una stima della spesa mensile, IVA esclusa. | CF "Service", "Estimates"; live explainer intro and FAQ 2 |
| Confrontiamo le offerte dei venditori con cui collaboriamo, non tutte quelle disponibili sul mercato. | CF "Market coverage", byte-identical (it repeats the first paragraph of the block above it; drop it here if you prefer) |

**Words:** 82. **Why:** puts the four variants on the home in one visible block. Weakness: the explainer intro already says the same thing, so this reads as repetition, and a heading with "comparatore luce, comparatore gas" looks like keyword stuffing to a human reader.

### 1B. Two extra FAQ rows (recommended)

**Where:** end of `FAQ` in `app/src/components/page1/faq.ts`, after row 15 ("Dove posso trovare un comparatore del prezzo del gas?"). Rows 16 and 17.

<!-- copy:start -->

**Posso usare VERSUS solo come comparatore gas o solo come comparatore luce?**

Sì. Scegli se confrontare solo la luce, solo il gas oppure luce e gas insieme, e indica se la fornitura è per la casa o per la partita IVA. Se conosci già il consumo annuo puoi inserirlo tu; per le abitazioni, altrimenti, lo stimiamo noi.

**Come funziona il confronto tariffe luce e gas su VERSUS?**

Per confrontare le tariffe scegli la fornitura, indichi se è per la casa o per la partita IVA e inserisci i consumi: vedi le offerte con una stima della spesa mensile, IVA esclusa. Il confronto è gratuito. Confrontiamo le offerte dei venditori con cui collaboriamo, non tutte quelle disponibili sul mercato.

<!-- copy:end -->

| Sentence | Fact ids |
|---|---|
| Row 16: choose only luce, only gas, or both; casa or partita IVA | CF "Service" |
| Row 16: "Se conosci già il consumo annuo puoi inserirlo tu; per le abitazioni, altrimenti, lo stimiamo noi" | live home FAQ row 2 (consumption estimated for homes, can be typed in) |
| Row 17: choose the supply, casa or partita IVA, enter consumption, see offers with a monthly estimate IVA esclusa | CF "Service", "Estimates" |
| Row 17: "Il confronto è gratuito." | CF "Cost to the customer" |
| Row 17: coverage sentence | CF "Market coverage", byte-identical |

**Words:** row 16 57, row 17 61. **Why:** the variants sit in question wording people type ("comparatore gas", "comparatore luce", "confronto tariffe luce e gas") and in a Q/A shape assistants quote; the wording differs from rows 1, 2, 6 and 13-15 so there is no duplicate answer. Builder note: FAQ count 15 to 17 in tests, JSON-LD, llms-full.

**Recommendation: 1B.** The home already explains the flow in the intro; two short rows add the variants without a third copy of the same description.

---

## 2. Home: "Chi c'è dietro VERSUS" paragraph

**Where:** last block of `EXPLAINER_BLOCKS` in `explainer.ts` (after "Cosa controllare prima di firmare"), so it also reaches `/llms-full.txt` automatically. Same data as the footer and as the approved guide "Come funziona un comparatore" ("Chi c'è dietro").

<!-- copy:start -->

**Chi c'è dietro VERSUS**

Dietro VERSUS c'è KEHILA S.r.l.s., con sede legale in Via Umberto 326 B, 95055 San Pietro Clarenza (CT), partita IVA 06237360877, REA CT-481759, iscritta al registro imprese presso la CCIAA Sud Est Sicilia. VERSUS è un comparatore luce e gas online e gratuito per chi lo usa. VERSUS opera come agente ed è remunerato dai venditori. Confrontiamo le offerte dei venditori con cui collaboriamo, non tutte quelle disponibili sul mercato. Puoi scriverci a info@versuscomparatorelucegas.it.

<!-- copy:end -->

| Sentence | Fact ids |
|---|---|
| Dietro VERSUS c'è KEHILA S.r.l.s., con sede legale in Via Umberto 326 B, 95055 San Pietro Clarenza (CT) | CF "Legal entity", "Registered office"; `company.ts` |
| partita IVA 06237360877, REA CT-481759, iscritta al registro imprese presso la CCIAA Sud Est Sicilia | CF "P.IVA / registro imprese", "REA"; footer shows the same line |
| VERSUS è un comparatore luce e gas online e gratuito per chi lo usa. | CF "Brand", "Service", "Cost to the customer" |
| VERSUS opera come agente ed è remunerato dai venditori. | CF "How VERSUS is paid", byte-identical |
| Confrontiamo le offerte dei venditori con cui collaboriamo, non tutte quelle disponibili sul mercato. | CF "Market coverage", byte-identical |
| Puoi scriverci a info@versuscomparatorelucegas.it. | CF "Email" (the footer already shows it) |

**Words:** 74 (heading excluded). **Why:** gives people and assistants one plain statement of who runs the site, how it is paid and what it covers, the same checks the guide on comparators tells visitors to make. Left out on purpose: capitale sociale and socio unico (not in the canonical facts; footer only), phone, personal names, any claim of independence or impartiality, any ranking or user count.

---

## 3. New guide: glossary `/guida/glossario-luce-gas`

**Role:** informational long tail ("cos'è il POD", "differenza kW kWh", "cosa significa PLACET", "mc smc") and a definitions page assistants can quote. It does not carry "comparatore luce e gas" in title or H1 (the home owns it); the phrase appears once, in the closing brand sentence of the intro.

<!-- copy:start -->

**Titolo Google** (54 caratteri): Glossario luce e gas: POD, PDR, kWh, Smc, PUN | VERSUS

**Descrizione Google** (147 caratteri): Glossario di luce e gas: cosa significano POD, PDR, kWh, Smc, PUN, PSV, PLACET e Scheda sintetica. Definizioni basate su ARERA e GME, senza prezzi.

**Etichetta nel footer** (9 caratteri): Glossario

# Glossario luce e gas: i termini di bolletta e contratto

**Intro** (82 parole): Questo glossario spiega in poche righe i termini che trovi in bolletta, nel contratto e nelle offerte di luce e gas: dai codici POD e PDR all'unità Smc, dagli indici PUN e PSV alle offerte PLACET e alla Scheda sintetica. Le definizioni vengono da fonti ufficiali come ARERA e il GME e non riportano prezzi né valori degli indici, che cambiano di continuo. Per confrontare le offerte puoi usare VERSUS, comparatore luce e gas, che mostra quelle dei venditori con cui collaboriamo.

### Consumo annuo e kWh

Il consumo annuo è il consumo di 12 mesi consecutivi, ricavato da letture o autoletture; se mancano i dati viene indicata una stima. Per la luce si misura in kWh (kilowattora): l'energia assorbita in un'ora da un apparecchio da 1 kW.

### Dual fuel

È il tipo di offerta che comprende luce e gas insieme, indicato così anche dal Portale Offerte. Nelle offerte standard PLACET, però, luce e gas non possono stare nello stesso contratto.

### Maggior tutela e tutela della vulnerabilità

Per la luce, dal 1 luglio 2024 la maggior tutela può essere scelta solo dai clienti vulnerabili; per il gas, dal gennaio 2024, il servizio di tutela è riservato ai clienti vulnerabili. Tra i criteri indicati da ARERA ci sono avere 75 anni o più, il bonus sociale e la disabilità riconosciuta dalla legge 104/92.

### Mercato libero

È il mercato in cui scegli da quale venditore e a quali condizioni comprare luce e gas: le condizioni sono concordate tra le parti, non fissate da ARERA. Per la luce, secondo ARERA, passarci è gratuito e non interrompe la fornitura.

### Oneri di sistema

Sono costi di interesse generale per il sistema elettrico e per il sistema gas, pagati dai clienti finali. Nella bolletta della luce sono una delle quattro voci indicate da ARERA, accanto a materia energia, trasporto e gestione del contatore, e imposte.

### PDR (Punto di Riconsegna)

È un codice di 14 numeri che identifica il punto fisico in cui il gas naturale viene consegnato dal venditore e prelevato dal cliente finale. Non cambia se cambi venditore.

### PLACET

Sta per Prezzo Libero A Condizioni Equiparate di Tutela. Sono offerte standard che ogni venditore deve includere per famiglie e piccole imprese, a prezzo fisso e a prezzo variabile, con durata indeterminata e condizioni economiche rinnovate ogni 12 mesi. ARERA ne fissa i termini contrattuali.

### POD (Punto di Prelievo)

È un codice alfanumerico di 14 o 15 caratteri che inizia sempre con IT e identifica il punto fisico in cui l'energia viene consegnata dal venditore e prelevata dal cliente finale. Non cambia se cambi venditore.

### Portale Offerte

È il portale pubblico previsto dalla legge 124/2017, realizzato e gestito da Acquirente Unico su disposizione di ARERA. Permette di confrontare gratis le offerte di luce, gas e dual fuel. Le informazioni sulle offerte sono fornite dai venditori, che ne sono gli unici responsabili.

### Potenza impegnata

È il livello di potenza indicato nel contratto e reso disponibile dal venditore; ARERA parla tecnicamente di potenza contrattualmente impegnata. In bolletta è espressa in kW. Serve, insieme al consumo annuo, per confrontare le offerte luce.

### Prezzo fisso e prezzo variabile

Con il prezzo fisso il prezzo dell'energia resta invariato per un periodo di tempo; con il prezzo variabile cambia in automatico a intervalli prestabiliti, seguendo un indice. Per le offerte variabili la Scheda sintetica indica il meccanismo di indicizzazione.

### PSV (Punto di Scambio Virtuale)

È il punto virtuale in cui il gas si scambia e si trasferisce, gestito da Snam Rete Gas. Nelle offerte PLACET a prezzo variabile per il gas il riferimento è la media mensile del PSV giorno prima.

### PUN Index GME

Il GME, gestore del mercato elettrico, lo definisce come il prezzo di riferimento dell'energia elettrica scambiata sul mercato del giorno prima (MGP), calcolato come media dei prezzi zonali ponderata per gli acquisti. Nelle pagine di ARERA sulle offerte PLACET luce l'indice è ancora indicato come PUN.

### Scheda sintetica

È il documento che il venditore deve consegnarti prima della firma, con le condizioni principali del contratto e la spesa annua stimata. Riporta anche le modalità e gli oneri per il recesso.

### Servizio a Tutele Graduali (STG)

È il servizio in cui, dal 1 luglio 2024, sono passati i clienti luce non vulnerabili che non avevano scelto il mercato libero. Dal 1 aprile 2027, secondo ARERA, non sarà più disponibile: chi non sceglie viene spostato, senza interruzioni, su un'offerta di mercato libero del suo venditore.

### Smc e coefficiente C

Il contatore del gas misura i metri cubi (mc), ma in bolletta i consumi sono fatturati in standard metri cubi (Smc), riferiti a 15 °C e a 1.013,25 millibar. Gli Smc si ottengono moltiplicando i mc per il coefficiente correttivo C, definito per ogni località.

### Confronta le offerte su VERSUS

Su VERSUS scegli luce, gas o luce e gas e inserisci i consumi: vedi una stima della spesa mensile, IVA esclusa. Confrontiamo le offerte dei venditori con cui collaboriamo, non tutte quelle disponibili sul mercato. VERSUS opera come agente ed è remunerato dai venditori. Per te il confronto è gratuito.

### Domande frequenti

**Che differenza c'è tra POD e PDR?**

Il POD identifica il punto di prelievo della luce: è un codice di 14 o 15 caratteri che inizia con IT. Il PDR identifica il punto di riconsegna del gas: è un codice di 14 numeri. Nessuno dei due cambia se cambi venditore.

**Che differenza c'è tra kW e kWh?**

La potenza impegnata, cioè la potenza indicata nel contratto luce, è espressa in kW. Il kWh misura invece i consumi di energia elettrica. Per confrontare le offerte luce servono il consumo annuo in kWh e la potenza impegnata in kW, che trovi in bolletta.

**Che differenza c'è tra mc e Smc?**

Il contatore del gas misura i metri cubi (mc); in bolletta i consumi sono fatturati in standard metri cubi (Smc), che si ottengono con un coefficiente correttivo C definito per ogni località.

**Dove trovo un glossario ufficiale della bolletta?**

ARERA pubblica sul suo sito il Glossario dei termini della bolletta, con schede per la luce e per il gas, tra cui POD, PDR, kWh e Smc. Per i termini dei mercati elettrico e gas, come PUN e PSV, c'è anche il glossario del GME.

### Fonti

- [ARERA, glossario dei termini della bolletta](https://www.arera.it/bolletta/glossario-dei-termini)
- [ARERA, glossario: POD](https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/pod)
- [ARERA, glossario: PDR](https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/pdr)
- [ARERA, glossario: kilowattora](https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/kilowattora)
- [ARERA, glossario: potenza impegnata](https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/potenza-impegnata)
- [ARERA, glossario: consumo annuo](https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/consumo-annuo)
- [ARERA, glossario: standard metro cubo](https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/standard-metro-cubo)
- [ARERA, glossario: coefficiente correttivo C](https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/coefficiente-correttivo-c)
- [ARERA, glossario: mercato libero](https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/mercato-libero)
- [ARERA, glossario: spesa per oneri di sistema](https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/spesa-per-oneri-di-sistema)
- [ARERA, guida alla lettura delle voci di spesa](https://www.arera.it/bolletta/guida-alla-lettura-delle-voci-di-spesa)
- [ARERA, offerte standard PLACET](https://www.arera.it/consumatori/offerte-standard-per-i-clienti-finali-placet)
- [ARERA, cosa sono le offerte a prezzo variabile](https://www.arera.it/atlante-per-il-consumatore/gas/il-mercato-dellenergia/le-offerte-commerciali/cosa-sono-le-offerte-a-prezzo-variabile)
- [ARERA, fine della tutela per la luce](https://www.arera.it/consumatori/fine-tutela-ele)
- [ARERA, fine della tutela per il gas](https://www.arera.it/consumatori/fine-tutela-gas-cosa-fare)
- [ARERA, clienti vulnerabili e Servizio a Tutele Graduali](https://www.arera.it/consumatori/clienti-vulnerabili-e-servizio-tutele-graduali-1)
- [ARERA, il Portale Offerte](https://www.arera.it/consumatori/il-portale-offerte)
- [GME, PUN Index GME](https://www.mercatoelettrico.org/it-it/Home/Pubblicazioni/Indici-GME/PUNIndexGme)
- [GME, glossario](https://www.mercatoelettrico.org/Home/Glossario)

<!-- copy:end -->

### Facts behind each entry

| Entry / row | Fact ids |
|---|---|
| Consumo annuo e kWh | FG 7.6, 7.2 |
| Dual fuel | FG 6.1, 6.3, 5.10 (first clause = editorial paraphrase of the label) |
| Maggior tutela e tutela della vulnerabilità | FG 5.1, 5.6 |
| Mercato libero | FG 7.8, 1.7 |
| Oneri di sistema | FG 7.9, 5.19 |
| PDR (Punto di Riconsegna) | FG 5.28, 7.7 |
| PLACET | FG 5.10 |
| POD (Punto di Prelievo) | FG 5.27, 7.7 |
| Portale Offerte | FG 6.1, 6.3, 6.4 |
| Potenza impegnata | FG 7.3, 1.13 |
| Prezzo fisso e prezzo variabile | FG 5.10, 5.11 |
| PSV (Punto di Scambio Virtuale) | FG 5.15 |
| PUN Index GME | FG 5.12, 5.13, 5.14 |
| Scheda sintetica | FG 1.12, 1.4 |
| Servizio a Tutele Graduali (STG) | FG 5.2, 5.3 |
| Smc e coefficiente C | FG 7.4, 7.5 |
| Intro, closing sentence | CF "Brand", "Market coverage" (implicit: "dei venditori con cui collaboriamo") |
| "Confronta le offerte su VERSUS" | CF "Service", "Estimates", "Market coverage", "How VERSUS is paid", "Cost to the customer" (byte-identical sentences, as in the other new guides) |
| FAQ: Che differenza c'è tra POD e PDR? | FG 5.27, 5.28, 7.7 |
| FAQ: Che differenza c'è tra kW e kWh? | FG 7.2, 7.3, 1.13 |
| FAQ: Che differenza c'è tra mc e Smc? | FG 7.4, 7.5 |
| FAQ: Dove trovo un glossario ufficiale della bolletta? | FG 7.1, 5.13, 5.15 |

### Numbers checked against `guides.test.ts` and `types.ts` (computed on the copy above)

| Item | Value |
|---|---|
| Title | 54 characters, ends with "\| VERSUS"; limit 60 |
| Description | 147 characters; limit 155 (`types.ts`), 160 (test) |
| Footer label | 9 characters; limit 22 |
| Intro | 82 words, "VERSUS, comparatore luce e gas" exactly once; limit 95 |
| Entries | 16 entries (701 words incl. headings); asked 12 to 16 |
| FAQ | 4 rows; limit 4 to 6 |
| Whole page copy | about 1,040 words incl. H1, intro, headings, entries, FAQ; asked about 800-1,000 |
| Forbidden wording `chiam\|demo\|club\|\+39\|numero verde\|migliore\|call` | 0 matches (also none of: telefono, indipendente, imparziale, "più conveniente", "più economico") |
| Coverage and agent sentences | present byte-identical once each (section "Confronta le offerte su VERSUS") |

**Why:** nothing on the site explains POD, kWh or Smc in a quotable place, and the glossary lets the 7 guides and the home point to one definitions page. Realistic value is long tail plus assistants (ARERA and suppliers rank first for single terms).

**Choices and open points for Giuseppe:**

1. Entries were chosen by search value among terms with a primary source; "Voltura e subentro", "Ripensamento", "Microimpresa" and "Allacciamento" are left to their guides (FG 2.1, 3.1, 1.11, 5.29/7.10 are available if you want them as entries 17 and up; the brief says at most 16).
2. Layout: each entry is a `SeoSection` (heading = term, one paragraph), so no template change is needed. A grouped layout (4 sections with bullets) is possible but gives weaker headings for "cos'è il POD".
3. "Dual fuel": the first sentence is the obvious meaning of the label, which the Portale Offerte uses as offer type (FG 6.3). No source defines the word (FG 7.12). Say if you prefer to delete the entry.
4. I deliberately wrote no "dove trovo il POD in bolletta" (no primary source, FG 7.12) and no kWh to Smc conversion.
5. "Maggior tutela" does not use the ARERA glossary entry of the same name: it is the pre-reform scope (FG 7.11). The entry follows FG 5.1 and 5.6.
6. Builder must (not drafted): add the page to `GUIDE_PAGES` and the sitemap, llms files and footer "Guide" row; update `guides.test.ts` (7 guides becomes 8, add the path to `NEW` so it gets the forbidden-wording check, date rules); `related` must contain `/guida/come-funziona-comparatore-luce-gas` (the test requires it in every guide); suggested `related`: come-funziona-comparatore, come-scegliere-offerta-luce-gas, fine-tutela-mercato-libero, cambio-fornitore-luce-gas. Linking the glossary FROM the other guides means swapping one of their 4 `related` slots: your call (suggested: cambio-fornitore, which has the POD/PDR section, and come-scegliere).

---

## 4. Voltura vs subentro comparison table (voltura guide)

**Where:** `/guida/voltura-luce-gas`, inside the existing section "Differenza tra voltura e subentro": keep the H2 and its current paragraph (the direct answer stays first), add the sentence and the table below it. Builder needs a new optional `table` field on `SeoSection` (`types.ts` has only `paragraphs` and `bullets`), accessible markup (`<caption>`, row headers), a 390 px layout that stacks each row into a card, and the same table as markdown in `/llms-full.txt`.

Table shape: header row plus 6 rows (the 7th is optional), each row = one row header (the aspect) and two cells (Voltura, Subentro).

<!-- copy:start -->

## Differenza tra voltura e subentro

(existing paragraph stays here)

La tabella riassume le differenze principali secondo le pagine di ARERA; per i casi particolari e per le fonti leggi le sezioni di questa guida.

|  | Voltura | Subentro |
|---|---|---|
| Che cos'è | Cambio di intestatario di un contratto già attivo. | Attivazione della fornitura da parte di un nuovo cliente dopo che il precedente ha chiuso il contratto. |
| Stato della fornitura | Resta attiva. Per il gas, secondo ARERA, il venditore resta lo stesso e la fornitura non si interrompe. | Il contatore era stato disattivato: l'operazione equivale a una riattivazione. |
| Come si richiede | Per la luce la presenta il nuovo cliente al venditore che già fornisce il servizio o, se vuole cambiare venditore, al nuovo venditore. | Si presenta al venditore che scegli, che inoltra la richiesta al distributore entro 2 giorni lavorativi. |
| Documenti | Un titolo che provi proprietà, possesso o detenzione legittima dell'immobile; l'autodichiarazione è accettata. | Lo stesso titolo, con autodichiarazione accettata. Per il gas, se l'impianto è stato modificato, anche la documentazione di sicurezza. |
| Tempi secondo ARERA | Circa 5 giorni lavorativi per la luce, se non cambi venditore, e circa 4 per il gas. | Dopo l'inoltro del venditore, il distributore attiva entro 5 giorni lavorativi per la luce e 10 per il gas. |
| Costi | Per la luce sul mercato libero dipendono dal contratto e non è dovuto alcun importo al distributore. Per il gas dipendono dal contratto e dal prezzario del distributore. | Per la luce valgono le stesse indicazioni. Per il gas il distributore addebita al venditore contributi stabiliti da ARERA; il costo per te dipende dal contratto. |
| Debiti del precedente intestatario (riga facoltativa) | Per il gas, in generale il venditore non può addebitarti le bollette non pagate del precedente intestatario, salvo che tu non sia estraneo al debito. | Stessa regola della voltura. |

<!-- copy:end -->

| Row | Voltura facts | Subentro facts |
|---|---|---|
| Che cos'è | FG 2.1, 2.13 | FG 3.1 |
| Stato della fornitura | FG 2.1, 2.13 | FG 3.1 |
| Come si richiede | FG 2.3 | FG 3.2, 3.3 |
| Documenti | FG 2.4 | FG 3.4 |
| Tempi secondo ARERA | FG 2.6, 2.7 | FG 3.2, 3.3 |
| Costi | FG 2.8, 2.10 | FG 3.5, 3.6 |
| Debiti del precedente intestatario (riga facoltativa) | FG 2.12 | FG 3.7 |

**Words:** about 227 without the optional row, 262 with it. **Why:** "differenza voltura subentro" is a comparison query and the prose answer exists but a table is rare in the results; every cell restates an existing, approved sentence of the two guides, so no new fact enters. Left out: the 23 euro (FG 2.9, 3.6 unverified), any amount for gas costs, subentro after disconnection for arrears (FG 3.9), the luce total time with a seller change (the ARERA page gives none).

**Mirror in the subentro guide? Recommendation: no.** The same rows would repeat about 250 words on a second URL for the same query and split the signal. Instead add one sentence to the subentro section "Quando serve il subentro invece della voltura": "Il confronto riga per riga con la voltura è nella guida dedicata alla voltura." (no new fact; the voltura guide is already in its `related` block). If you want a real link inside the text, the intro/paragraph renderer must first support inline links; today only the `related` block links.

---

## 5. Guide titles and descriptions tuned to the Search Console queries

Limits: title at most 60 characters and ending with "| VERSUS" (suffix rule already decided); description at most 155 (`types.ts`; the test allows 160). Search Console data was used to choose words only. Nothing is copied from competitors and no wording claims more than the guide says.

### 5a. `/guida/voltura-luce-gas`

| | Text | Length |
|---|---|---|
| Current title | Voltura luce e gas: cos'è, documenti e tempi \| VERSUS | 53 |
| Proposed title | **keep** | 53 |
| Current description | Cos'è la voltura di luce e gas, chi la richiede, quali documenti servono, tempi e costi, e differenza dal subentro. Guida basata su ARERA. | 138 |
| Proposed description | Voltura di luce (energia elettrica) e gas: cos'è, chi la richiede, documenti, tempi, costi e differenza dal subentro. Guida basata su ARERA. | 140 |

**Why:** "voltura energia elettrica" (17 impressions at position 20) is the formal name of the luce voltura; ARERA's own pages say energia elettrica. Adding it in brackets after "luce" in the description matches the query without touching the title. The page text covers luce and gas (sections "Chi deve fare la richiesta", "Documenti", "Tempi"), so the claim is true. Title kept: the query already sits at position 20 and the title already has "voltura luce e gas".

### 5b. `/guida/subentro-luce-gas`

| | Text | Length |
|---|---|---|
| Current title | Subentro luce e gas: quando serve e come si fa \| VERSUS | 55 |
| Proposed title | Subentro gas e luce: quando serve e come si fa \| VERSUS | 55 |
| Current description | Cos'è il subentro di luce e gas, quando serve al posto della voltura, documenti, tempi di riattivazione e costi. Guida basata su ARERA. | 135 |
| Proposed description | Subentro gas e luce: cos'è, quando serve al posto della voltura, documenti, tempi di riattivazione e costi. Guida basata su ARERA. | 130 |

**Why:** "subentro gas" (23 impressions at position 68) and "subentro gas e luce" order do not appear in the current title, which says "subentro luce e gas". "Subentro gas e luce" puts the exact two-word query first, and the page does cover gas (distributor times, safety documentation, costs paid to the distributor). The H1 stays "Subentro di luce e gas: quando serve". Position 68 means the title alone will not move the page; it only removes a mismatch.

### 5c. `/guida/come-scegliere-offerta-luce-gas`: title and description keep; one optional FAQ row

Title "Come scegliere un'offerta luce e gas: guida | VERSUS" (52 characters) and description (156 characters) already contain "offerta luce e gas" (71 impressions at position 18.8, the page's main query). "Offerta gas e luce" and "offerta luce gas" are the same words in another order and Google matches them; "pacchetti luce e gas" cannot be added truthfully because the guide never discusses bundles, and the word "pacchetto" would suggest a discount that no fact supports. "Confronto tariffe luce e gas" is left to the home (section 1) so the guide does not compete with it. The only honest way to serve the "insieme" intent is an FAQ row (the guide has 4, the maximum is 6):

<!-- copy:start -->

**Conviene un'offerta luce e gas insieme o due offerte separate?**

Dipende dalle condizioni di ciascuna offerta, quindi non c'è una risposta valida per tutti. Nelle offerte standard PLACET, per esempio, ARERA stabilisce che luce e gas non possono stare nello stesso contratto. Confronta la spesa annua stimata nella Scheda sintetica e leggi durata e recesso di ogni offerta.

<!-- copy:end -->

| Sentence | Fact ids |
|---|---|
| Dipende dalle condizioni di ciascuna offerta, quindi non c'è una risposta valida per tutti. | same logic as live guide FAQ 1 and home FAQ 8 (no verdict) |
| Nelle offerte standard PLACET ... luce e gas non possono stare nello stesso contratto. | FG 5.10 |
| Confronta la spesa annua stimata nella Scheda sintetica e leggi durata e recesso di ogni offerta. | FG 1.12, 1.4; wording of live guide FAQ 1 |

**Words:** 58. **Why:** answers the "offerta luce e gas / gas e luce / pacchetti" family with a true, neutral statement and a pointer to the checks; no claim that one solution is cheaper. Priority 4: it is beyond the five items you asked for, drop it freely.

### 5d. Keep as they are

| Page | Title (chars) | Why keep |
|---|---|---|
| `/guida/fine-tutela-mercato-libero` | Fine della tutela e mercato libero: cosa cambia \| VERSUS (56) | 181 impressions at 27.2; no query in your list points to a missing word; the description is already at the 160 test limit. |
| `/guida/primo-allaccio-luce-gas` | Primo allaccio luce e gas: cos'è e come funziona \| VERSUS (57) | 66 impressions at 24.5; no mismatch between title and the data given. |
| `/guida/cambio-fornitore-luce-gas` | Cambio fornitore luce e gas: come funziona \| VERSUS (51) | 49 impressions at 54.6, no query listed for it; "cambio fornitore luce e gas" is already the title. The gap there is content depth, not wording. |
| `/guida/come-funziona-comparatore-luce-gas` | Come funziona un comparatore luce e gas \| VERSUS (48) | 9 impressions at 5.8: already ranking for "comparatore" queries; do not touch. |
| `/` (home) | Comparatore luce e gas: confronta le offerte gratis \| VERSUS | Already carries the goal keyword; its variants are handled by section 1. |

Queries with no matching page and no truthful retitle: "luce e gas" (32 at 59) and "contratto luce" (21 at 61) are head terms of the whole site; "comparatore offerte luce e gas" (2 at 15.5) is covered by the home and guide 7.

---

## Facts left out or newly verified

- Newly verified (added to `fonti-guide.md`, section 7, raw ARERA HTML read 2026-11-23): FG 7.1 glossary exists (72 entries), 7.2 kWh, 7.3 potenza impegnata, 7.4 Smc with reference conditions, 7.5 coefficiente C, 7.6 consumo annuo, 7.7 POD and PDR re-read, 7.8 mercato libero, 7.9 oneri di sistema, 7.10 microimprese.
- Left out on purpose: kWh to Smc conversion (not on any page read), where POD/PDR sit on the bill (FG 7.12), the 23 euro figure (FG 2.9, 3.6), any euro amount or percentage, the ARERA glossary entries "Maggior tutela" and "Servizio di tutela" (outdated scope, FG 7.11), IVA rates, "indipendente" for the Portale Offerte (FG 6.11), PUN "in force since 1 January 2025" (FG 5.13), subentro after disconnection for arrears (FG 3.9), the 3 kW "for most homes" figure of the potenza impegnata page (time-bound).
- Reminder (not part of this round): the live home explainer, the guides 1 to 6 and the offers pages still say "il sito gratuito e indipendente di ARERA" for the Portale Offerte; the drafts above avoid the adjective (see D-content 4b, option 1).
