# F1: freshness check of guide sources, 2026-12-10

Read-only check. All pages below were fetched on 2026-12-10 with curl (raw HTML converted to text; PDFs converted with macOS PDFKit) into the session scratchpad, and read. No code or copy was changed. Quotes are at most 15 words, in the original Italian.

Sources used beyond the brief's list (kept apart on purpose): the Acquirente Unico "SII Portale" (system operator named by ARERA in delibera 58/2026/R/eel) and the ARERA consumer pages. Search engines were used only to find which primary page to read; nothing is taken from their summaries.

---

## Part A: monthly items of T19.5 section 3

### A1. STG end date (domestic non-vulnerable customers)

| Item | Verdict | Source URL | Quote | Note |
|---|---|---|---|---|
| ARERA still says STG ends, 1 April 2027 | STILL TRUE | https://www.arera.it/consumatori/clienti-vulnerabili-e-servizio-tutele-graduali-1 | "Dal 1° aprile 2027 il Servizio a Tutele Graduali non sarà più disponibile." | Page unchanged in substance; fetched 2026-12-10, HTTP 200. Same on https://www.arera.it/consumatori/fine-tutela-ele ("Dal 1° aprile 2027 il Servizio a Tutele Graduali non sarà più disponibile.") |
| Last day of current STG = 31 March 2027 | STILL TRUE | https://www.arera.it/consumatori/fine-tutela-ele | "fino al 31 marzo 2027" | Also in delibera 439/2026/R/eel (24 Nov 2026, the newest STG act): current three STG "con scadenza al 31 marzo 2027" (https://www.arera.it/fileadmin/allegati/docs/26/439-2026-R-eel.pdf) |
| Official extension by decree or ARERA resolution? | NO EXTENSION FOUND | https://www.arera.it/atti-e-provvedimenti/dettaglio/26/439-26 | "dal 1° aprile 2027 al 31 marzo 2030" | ARERA delibera 439/2026/R/eel of 24 Nov 2026 still plans the new STG assignment from 1 April 2027 to 31 March 2030 (for customers without a seller). Delibera 262/2026/R/eel (23 Jul 2026) same. ARERA's list of STG acts (keyword search "tutele graduali", year 2026) shows nothing after 439/2026 |
| MASE extension to 31 Dec 2027 (reported in the T19.5 note) | CONFIRMED AS A PROPOSAL ONLY | https://www.mase.gov.it/portale/-/energia-mase-al-lavoro-per-prorogare-le-tutele-graduali-fino-al-2027 | "sta valutando l'introduzione di misure volte a prorogare fino al 31 dicembre 2027" | MASE press note, page footer "Ultimo aggiornamento 12.10.2026". It says "sta valutando" and "ipotesi allo studio": no measure adopted. It concerns microimprese, PMI and domestic customers |
| Gazzetta Ufficiale | NO DECREE FOUND | https://www.gazzettaufficiale.it/30giorni/serie_generale | (no match) | I downloaded and text-searched every Serie Generale issue from n. 263 (11 Nov 2026) to n. 286 (9 Dec 2026), plus n. 227 (30 Sep): zero hits for "tutele graduali" or "tutela graduale". Issue of 10 Dec 2026 not yet listed. Issues before 11 Nov (except 30 Sep) not searched |
| Normattiva | NOT READ | https://www.normattiva.it | n/a | Not consulted (no specific act to open; no decree surfaced elsewhere) |
| Camera dei deputati amendment (30 Jun 2027, vulnerable only) | NOT READ | https://camera.it/leg19/824 | n/a | A search snippet mentioned an amendment in committee; the page returned an empty response. Not a primary source of the brief and not read; do not rely on it |

Every date sentence of the guide `fine-tutela-mercato-libero` (`app/src/content/seo/guides.ts`):

| Line | Sentence (date part) | Verdict | Source URL | Quote |
|---|---|---|---|---|
| 657 | description: "cosa fare prima del 1 aprile 2027" | STILL TRUE | https://www.arera.it/consumatori/clienti-vulnerabili-e-servizio-tutele-graduali-1 | "Dal 1° aprile 2027 il Servizio a Tutele Graduali non sarà più disponibile." |
| 660 | intro: "dal 1 luglio 2024 la maggior tutela è riservata ai clienti vulnerabili" | STILL TRUE | https://www.arera.it/consumatori/fine-tutela-ele | "dal 1° luglio 2024, il servizio di maggior tutela" ... "dai soli clienti vulnerabili" |
| 660 | intro: STG "dal 1 aprile 2027 non sarà più disponibile" | STILL TRUE | as 657 | as 657 |
| 660 | intro: gas "dal gennaio 2024 ... riservato ai clienti vulnerabili" | STILL TRUE | https://www.arera.it/consumatori/fine-tutela-gas-cosa-fare | "Per il gas, dal gennaio 2024, il servizio di tutela non è più disponibile" |
| 660 | intro: "Le date sono quelle indicate da ARERA a novembre 2026: ricontrollale" | STILL TRUE (as a statement of when it was checked); re-reading today found no change, so the wording stays honest | n/a | n/a |
| 665 | "dal 1 luglio 2024 la maggior tutela ... solo i clienti vulnerabili" | STILL TRUE | https://www.arera.it/consumatori/fine-tutela-ele | as 660 |
| 666 | "passati dal 1 luglio 2024 al Servizio a Tutele Graduali, con il venditore assegnato alla loro zona" | STILL TRUE | https://www.arera.it/consumatori/fine-tutela-ele | "è passato automaticamente al Servizio a Tutele Graduali" |
| 678, 680 | "Dal 1 aprile 2027 ... non è più disponibile: resta per i clienti senza venditore" | STILL TRUE | https://www.arera.it/consumatori/clienti-vulnerabili-e-servizio-tutele-graduali-1 | "il Servizio sarà riservato esclusivamente ai clienti senza venditore" |
| 680-681 | switch "senza interruzioni", "12 mesi", "nessuna penale", lowest estimated annual spend among offers of "dicembre 2026" | STILL TRUE | same page | "durata minima di 12 mesi e non prevederà costi in caso di recesso anticipato" |
| 681 | "A dicembre 2026 il cliente riceve una sintesi dell'offerta; i documenti completi possono arrivare entro il 31 marzo 2027." | STILL TRUE (see A2) | same page | "la documentazione completa potrà essere trasmessa entro il 31 marzo 2027" |
| 682 | vulnerable customers go "dal 1 aprile 2027" to Maggior Tutela; form "da settembre 2026" | STILL TRUE | same page | "dal 1° aprile 2027 passeranno al Servizio di Maggior Tutela" |
| 688 | gas "dal gennaio 2024" | STILL TRUE | https://www.arera.it/consumatori/fine-tutela-gas-cosa-fare | as 660 |
| 701 | businesses: STG "dal 1 aprile 2023" micro, "dal 1 luglio 2024" small, lists "fino al 31 marzo 2027" | STILL TRUE | https://www.arera.it/consumatori/il-servizio-a-tutele-graduali | "Fornitori (dall'1 aprile 2023 al 31 marzo 2027)" and "Fornitori (dal 1 luglio 2024 al 31 marzo 2027)" |
| 726 | FAQ question "Cosa succede il 1 aprile 2027 ..." | STILL TRUE | as 680 | as 680 |
| 735 | FAQ gas "dal gennaio 2024" | STILL TRUE | as 660 | as 660 |
| 743 | FAQ "modulo allegato alle bollette da settembre 2026" | STILL TRUE | as 682 | "bolletta inviata a partire da settembre 2026" |

Other live pages repeating the STG date (not edited, same verdict): `guides.ts` line 597 (come-scegliere guide) and line 965 (glossary guide), both "dal 1 aprile 2027 ... non sarà più disponibile": STILL TRUE.

Not verifiable and unchanged: what happens to businesses on 1 April 2027 (the guide says "verifica sulle pagine di ARERA"; wording is cautious and still right). Delibera 262/2026 art. 3.3 and 3.6(d) address non-domestic STG customers too (see new entry 8.8 below), but I did not turn this into copy.

**Overall A1: unchanged. 1 April 2027 / 31 March 2027 stand. No extension has been adopted; MASE only says it is evaluating one (note updated 12 Oct 2026).**

### A2. The sentence "A dicembre 2026 il cliente riceve una sintesi dell'offerta..." (guides.ts line 681)

| Item | Verdict | Source URL | Quote | Note |
|---|---|---|---|---|
| Is it still what ARERA says? | YES, still ARERA's wording (future tense on ARERA's page) | https://www.arera.it/consumatori/clienti-vulnerabili-e-servizio-tutele-graduali-1 | "A dicembre 2026, il venditore comunicherà in forma sintetica le condizioni economiche" | The page is unchanged and still speaks in the future. Same page: "la documentazione completa potrà essere trasmessa entro il 31 marzo 2027" |
| What the binding act says | CONSISTENT | https://www.arera.it/fileadmin/allegati/docs/26/262-2026-R-eel.pdf (art. 3.3) | "Nel mese di dicembre 2026, ciascun esercente le tutele graduali invia" | Written communication, own channel, heading "Nuove condizioni di fornitura valide dal 1° aprile 2027", with the Scheda sintetica (art. 3.6). Art. 3.7: remaining contract documents "purché entro il 31 marzo 2027". Art. 3.8: a further information letter between January and March 2027 (Allegato E) to customers still in the service |
| Has it happened yet? | NOT VERIFIABLE | n/a | n/a | The act gives the whole month of December 2026 to send it (art. 3.3; art. 3.5 for customers activated in December: by end of December). Today is 10 Dec: mailing is in progress. No ARERA page says it has been completed |
| Will it read as stale from January 2027? | YES | n/a | n/a | "A dicembre 2026 il cliente riceve" is a present-tense event of a month that will be over. From 1 January the facts to report are: the communication was due in December 2026; a further letter is due January-March 2027 (art. 3.8); full documents by 31 March 2027. Customers activated from 1 Jan 2027 are not covered by the offer switch: art. 2.2 "ad eccezione dei clienti per cui si sia attivato il servizio a tutele graduali dal 1° gennaio 2027" (the guide does not mention this exception) |

### A3. 24-hour electricity switch (delibera ARERA 58/2026/R/eel)

| Item | Verdict | Source URL | Quote | Note |
|---|---|---|---|---|
| What the delibera does | CONFIRMED | https://www.arera.it/atti-e-provvedimenti/dettaglio/26/58-26 | "procedura tecnica ridotta a 24 ore di un giorno lavorativo" | Adopted 3 Mar 2026, published 6 Mar 2026. Description: for "clienti finali domestici non morosi, e comunque complessivamente entro tre settimane". Settore elettrico only (R/eel); no gas provision read |
| In force from when? | **1 DECEMBER 2026** (closes FG 1.10) | https://www.arera.it/fileadmin/allegati/docs/26/58-2026-R-eel.pdf (full text, deliberation point 6) | "trovino applicazione a decorrere dal 1° dicembre 2026" | Point 7: old process allowed until 10 Nov 2026, old Allegato A to delibera 487/2015 repealed with effect from 30 Nov 2026. Allegati A1 and A2 each carry "Valido dal 1° dicembre 2026" (https://www.arera.it/fileadmin/allegati/docs/26/58-2026-R-eel-ALLEGATO_A1.pdf) |
| Is the system actually running? | YES at the operator level | https://siiportale.acquirenteunico.it/-/avvio-preliminary-check-e-nuovo-switching-eel | "a partire dalle ore 08:00 del 01/12/2026" | SII notice of 23 Nov 2026: the SII manager guarantees reception of Switching and Preliminary Check requests from 08:00 on 1 Dec 2026. Second notice 27 Nov 2026 on service registration (https://siiportale.acquirenteunico.it/-/registrazioni-servizi-preliminary-check-e-nuovo-switching-eel). Acquirente Unico is the SII manager named in the delibera (point 5); not on the brief's list, flagged as operator source |
| Customer-facing confirmation | YES, on the Portale Offerte | https://www.ilportaleofferte.it/portaleOfferte/it/cambio-fornitore-energia-elettrica-gestore-gas-luce.page | "A partire dal 1° dicembre 2026 ogni venditore che abbia sottoscritto un contratto" | Continues: the seller must forward a preliminary request to the SII "per procedere allo switching"; the customer is informed in the personal area of the Portale Offerte (SPID or CIE) |
| For whom is the fast path? | Domestic customers, luce only, if conditions met | https://www.arera.it/fileadmin/allegati/docs/26/58-2026-R-eel-ALLEGATO_A1.pdf (art. 6.2, 7.1) | "la tipologia di fornitura sia uso domestico" | Art. 6.2 conditions: domestic use, point active and not suspended, no indemnity requests, dispatching-user and distributor consents. Art. 7.1: if not all met, "non siano soddisfatte tutte le condizioni di cui al precedente comma 6.2" the ordinary request applies (sent at least 10 working days before the switch date, art. 7.2). Fast request: art. 6.3 "entro e non oltre 1 giorno lavorativo antecedente la data" of the switch |
| ARERA consumer pages mention the new times? | NO | https://www.arera.it/atlante-per-il-consumatore/gas/il-mercato-dellenergia/il-mercato-libero/quanto-tempo-serve-per-passare-dal-vecchio-al-nuovo-venditore | "occorrono normalmente da uno a due mesi" | That is the gas atlante page (unchanged). No ARERA consumer page or press release read says the luce 24-hour switch is operating. The only ARERA operator notice (10 Apr 2026, https://www.arera.it/comunicati-operatore/dettaglio/nuova-disciplina-cambio-fornitore-mercato-elettrico) is a seminar announcement with no date |
| Verdict on the guide sentence (guides.ts line 179) | NOT WRONG, NOW INCOMPLETE | n/a | n/a | It says ARERA "ha approvato a marzo 2026" and the delibera "prevede". It does not say that the rules apply from 1 December 2026, nor the conditions. FG 1.10 can move to VERIFIED for the start date. What I did not find: any statistic or ARERA statement that real switches are already completing in 24 hours (not verifiable). A proposal is in `docs/geo/bozze-fase25.md` |

The gas switching sentences of the same guide are unchanged: "da uno a due mesi", switches on the 1st of the month, request by the 10th, ripensamento 14/30 days (same atlante page, https://www.arera.it/atlante-per-il-consumatore/gas/il-mercato-dellenergia/il-mercato-libero/quanto-tempo-serve-per-passare-dal-vecchio-al-nuovo-venditore: "entro il giorno 10 di un dato mese").

---

## Part B: glossary sources (all 19 URLs of the "Fonti" list)

HTTP status is the final status after following redirects (none redirected). All 19: 200.

| # | URL (short) | HTTP | Facts the glossary takes (FG id) | On the page today? | Quote |
|---|---|---|---|---|---|
| 1 | arera.it/bolletta/glossario-dei-termini | 200 | 7.1: glossary with entries for luce and gas, full download | yes | "Numero pagine: 5 per 72 risultati." |
| 2 | .../dettaglio/pod | 200 | 5.27, 7.7: 14 or 15 characters, starts with IT, unchanged on switch | yes | "Il codice non cambia anche se si cambia venditore." |
| 3 | .../dettaglio/pdr | 200 | 5.28, 7.7: 14 digits, unchanged on switch | yes | "composto da 14 numeri che identifica il punto di riconsegna" |
| 4 | .../dettaglio/kilowattora | 200 | 7.2: energy absorbed in 1 hour by a 1 kW appliance | yes | "l’energia assorbita in 1 ora da un apparecchio avente la potenza di 1 kW" |
| 5 | .../dettaglio/potenza-impegnata | 200 | 7.3: level of power in the contract, "potenza contrattualmente impegnata", in kW on the bill | yes (page also says "attualmente di 3 kW": still unused) | "tecnicamente si parla di potenza contrattualmente impegnata" |
| 6 | .../dettaglio/consumo-annuo | 200 | 7.6: 12 consecutive months, readings or self-readings, estimate if missing | yes | "consumo relativo a 12 mesi consecutivi di fornitura" |
| 7 | .../dettaglio/standard-metro-cubo | 200 | 7.4: mc to Smc, 15 C and 1.013,25 millibar, coefficient C per locality | yes | "Gli Smc si ottengono moltiplicando i metri cubi per un coefficiente correttivo" |
| 8 | .../dettaglio/coefficiente-correttivo-c | 200 | 7.5: C converts mc to Smc | yes (page has a worked numeric example, unused) | "converte il consumo misurato dal contatore, espresso in metri cubi" |
| 9 | .../dettaglio/mercato-libero | 200 | 7.8: free choice of seller, conditions agreed between parties, not set by the Authority | yes | "non fissate dall’Autorità" |
| 10 | .../dettaglio/spesa-per-oneri-di-sistema | 200 | 7.9: costs of general interest for the electricity or gas system, paid by final customers | yes | "pagati dai clienti finali" |
| 11 | arera.it/bolletta/guida-alla-lettura-delle-voci-di-spesa | 200 | 5.19: oneri di sistema among the luce bill items beside materia energia, trasporto e gestione del contatore, imposte | page unchanged in content; see flag F-1 | "Spesa per oneri di sistema" (table row) |
| 12 | arera.it/consumatori/offerte-standard-per-i-clienti-finali-placet | 200 | 5.10, 5.11, 5.14, 5.15: PLACET definition, fixed and variable, indefinite term, 12-month renewal, no luce+gas in one contract, PUN still named, gas PSV monthly average | yes; page date moved from 3 Nov to 2 Dec 2026 (only the monthly values changed) | "I contratti delle offerte PLACET hanno durata indeterminata" |
| 13 | arera.it/atlante-per-il-consumatore/gas/.../cosa-sono-le-offerte-a-prezzo-variabile | 200 | 5.11: variable price changes automatically at set intervals by an index; Scheda sintetica states the indexing mechanism | yes | "quale è il meccanismo d'indicizzazione adottato" |
| 14 | arera.it/consumatori/fine-tutela-ele | 200 | 5.1, 5.2: from 1 Jul 2024 maggior tutela only for vulnerable; others to STG; criteria 75+, bonus, L.104 | yes | "può essere scelto dai soli clienti vulnerabili" |
| 15 | arera.it/consumatori/fine-tutela-gas-cosa-fare | 200 | 5.6: gas tutela only for vulnerable since January 2024 | yes | "Per il gas, dal gennaio 2024, il servizio di tutela non è più disponibile" |
| 16 | arera.it/consumatori/clienti-vulnerabili-e-servizio-tutele-graduali-1 | 200 | 5.2, 5.3, 1.7, 1.12, 5.9: STG ends 1 Apr 2027, switch without interruption, switching free, Scheda sintetica | yes | "il cambio del contratto è gratuito" (full: "gratuito, non richiede la sostituzione del contatore") |
| 17 | arera.it/consumatori/il-portale-offerte | 200 | 6.1: Portale Offerte per law 124/2017, built and managed by Acquirente Unico on ARERA's direction, free comparison | yes | "realizzato e gestito da Acquirente Unico, come disposto dall'ARERA" |
| 18 | mercatoelettrico.org/.../PUNIndexGme | 200 | 5.12: reference price of electricity traded on the MGP, calculated by the GME | yes (page sits behind a terms-acceptance screen, text still in the HTML) | "prezzo di riferimento dell'energia elettrica scambiata sul MGP calcolato dal GME" |
| 19 | mercatoelettrico.org/Home/Glossario | 200 | 5.13, 5.15: PUN Index GME = weighted average of zonal prices; PSV run by Snam Rete Gas | yes | "Media dei prezzi zonali di MGP ponderata con gli acquisti totali" and, for PSV, "organizzato e gestito da Snam Rete Gas" |

Verdict per entry (16 entries + 4 FAQ rows):

| Entry / row | Verdict | Sources (row #) | Note |
|---|---|---|---|
| Consumo annuo e kWh | unchanged | 4, 6 | |
| Dual fuel | unchanged | 12 + Portale Offerte (see F-3) | "Dual Fuel" is an option label on https://www.ilportaleofferte.it/portaleOfferte/it/portale_offerte.page; "comprende luce e gas insieme" is editorial (FG 6.1 note). PLACET page: "non prevedono la fornitura congiunta di energia elettrica e gas naturale" |
| Maggior tutela e tutela della vulnerabilità | unchanged | 14, 15 | |
| Mercato libero | unchanged | 9, 16 | |
| Oneri di sistema | unchanged, wording flagged (F-1) | 10, 11 | |
| PDR | unchanged | 3 | |
| PLACET | unchanged | 12 | Page date now 2 Dec 2026 |
| POD | unchanged | 2 | |
| Portale Offerte | unchanged, sourcing flagged (F-3) | 17 | |
| Potenza impegnata | unchanged | 5, 16 | |
| Prezzo fisso e prezzo variabile | unchanged | 12, 13 | |
| PSV | unchanged, wording flagged (F-2) | 12, 19 | |
| PUN Index GME | unchanged | 12, 18, 19 | PLACET page still says "indicizzato al PUN (Prezzo Unico Nazionale)" |
| Scheda sintetica | unchanged, sourcing flagged (F-3) | 16 | |
| Servizio a Tutele Graduali (STG) | unchanged | 14, 16 | No extension adopted (A1) |
| Smc e coefficiente C | unchanged | 7, 8 | |
| FAQ: POD e PDR | unchanged | 2, 3 | |
| FAQ: kW e kWh | unchanged | 4, 5, 16 | |
| FAQ: mc e Smc | unchanged | 7, 8 | |
| FAQ: glossario ufficiale della bolletta | unchanged | 1, 19 | The ARERA glossary does list POD, PDR, kWh and Smc entries (all four detail pages return 200) |

Count: 20 of 20 entries and rows unchanged; 0 changed; 0 source not reachable; 19 of 19 URLs reachable (HTTP 200). Three wording or sourcing flags below.

Flags (none is a changed fact; all are about how honest "sources verified on 2026-12-10" is):

- **F-1 "quattro voci" (Oneri di sistema entry):** the glossary says oneri di sistema are "una delle quattro voci indicate da ARERA". The ARERA guide page (row 11) lists eight rows: materia energia, trasporto e gestione del contatore, oneri di sistema, Ricalcoli, Altre partite, Bonus sociale, Imposte, Canone TV. Ricalcoli, Altre partite, Bonus sociale and Canone TV are each marked "presente solo nelle bollette in cui...". So "four" is an inference (the four rows without that qualifier), not an ARERA sentence. FG 5.19 recorded it as "four items" the same way. Safer wording: "una delle voci della bolletta luce descritte da ARERA", or drop the number.
- **F-2 PSV wording:** the glossary says the PSV "è il punto virtuale in cui il gas si scambia e si trasferisce, gestito da Snam Rete Gas". The GME glossary defines "PSV" as "il sistema per scambi/cessioni di gas al Punto di Scambio Virtuale ... organizzato e gestito da Snam Rete Gas" (the system, not the point). Minor; FG 5.15 summarises it as "virtual trading point". Suggest "il sistema, gestito da Snam Rete Gas, in cui...".
- **F-3 facts that come from pages NOT in the "Fonti" list.** I read these today too, so the date is honest for them, but the list should carry them: (a) Portale Offerte entry: "dual fuel" and "le informazioni ... fornite dai venditori, che ne sono gli unici responsabili" come from https://www.ilportaleofferte.it/portaleOfferte/it/portale_offerte.page ("Dual Fuel") and https://www.ilportaleofferte.it/portaleOfferte/it/informazioni-legali.page ("fornite dai venditori di energia elettrica i quali sono gli unici responsabili"); (b) Scheda sintetica: "modalità e oneri per il recesso" comes from https://www.arera.it/atlante-per-il-consumatore/elettricita/il-mercato-dellenergia/il-mercato-libero/cambiare-venditore-ha-un-costo ("nel riquadro “Modalità e oneri per il recesso” della Scheda sintetica"), HTTP 200, unchanged. Neither is on the 19-URL list; the first is the ilportaleofferte.it domain, which the brief names as primary.

Also note for the FG sheet: the ARERA page for FG 5.10 now shows "pagina aggiornata il 2 dicembre 2026" (the sheet says 3 November 2026).

---

## New entries for `docs/geo/fonti-guide.md`

Proposed as section 8 ("Freshness check 2026-12-10"), same format as the existing entries.

- 8.1 Delibera 58/2026/R/eel (luce switching reform): its provisions apply from 1 December 2026 (deliberation point 6); Allegati A1 and A2 "Valido dal 1° dicembre 2026"; the old switching process was usable until 10 November 2026 and its rules repealed from 30 November 2026 (point 7). Source: https://www.arera.it/fileadmin/allegati/docs/26/58-2026-R-eel.pdf . Date: adopted 3 March 2026, published 6 March 2026. Status: VERIFIED 2026-12-10 (closes the start-date part of FG 1.10)
- 8.2 Same delibera, Allegato A1: the fast switching request (richiesta veloce) requires domestic use, active and not suspended point, no indemnity requests, dispatching-user and distributor consent or silent consent (art. 6.2), sent at least 1 working day before the switch date (art. 6.3); if not all conditions hold, the ordinary request applies, sent at least 10 working days before the switch date (art. 7.1, 7.2); every request is preceded by a preliminary check (art. 5). Source: https://www.arera.it/fileadmin/allegati/docs/26/58-2026-R-eel-ALLEGATO_A1.pdf . Date: valid from 1 December 2026. Status: VERIFIED 2026-12-10
- 8.3 Acquirente Unico as SII manager: "il Gestore del SII garantirà la ricezione delle pratiche di Switching e Preliminary Check a partire dalle ore 08:00 del 01/12/2026". Source: https://siiportale.acquirenteunico.it/-/avvio-preliminary-check-e-nuovo-switching-eel . Date: 23 November 2026. Status: VERIFIED 2026-12-10 as an operator notice (not an ARERA page)
- 8.4 Portale Offerte, page "Cambio fornitore energia elettrica": from 1 December 2026 every seller that has signed a luce contract with a final customer must forward a preliminary request to the SII to proceed with the switch; the customer is informed of it in his personal area of the Portale Offerte (SPID or CIE). Source: https://www.ilportaleofferte.it/portaleOfferte/it/cambio-fornitore-energia-elettrica-gestore-gas-luce.page . Date: none shown. Status: VERIFIED 2026-12-10
- 8.5 That luce switches actually complete in 24 hours in practice, and any ARERA statistic or consumer-page text saying so: not found. ARERA's consumer pages (atlante, fine tutela) do not mention the 24-hour switch; the gas atlante page still says one to two months (FG 1.8). Status: UNVERIFIED
- 8.6 STG, binding acts: delibera 262/2026/R/eel (23 July 2026) and 439/2026/R/eel (24 November 2026) keep 31 March 2027 as the end of the current three STG and set a new STG assignment from 1 April 2027 to 31 March 2030 for customers left without a seller (domestic non-vulnerable and small businesses in low voltage). Sources: https://www.arera.it/fileadmin/allegati/docs/26/262-2026-R-eel.pdf and https://www.arera.it/fileadmin/allegati/docs/26/439-2026-R-eel.pdf . Date: as stated. Status: VERIFIED 2026-12-10
- 8.7 STG communications timetable (delibera 262/2026, Allegato A, Article 3): in December 2026 each STG seller sends non-vulnerable customers a written communication headed "Nuove condizioni di fornitura valide dal 1° aprile 2027" with the Scheda sintetica (3.3, 3.6); remaining contract documents by 31 March 2027 (3.7); a further information letter between January and March 2027 (3.8); customers activated in the STG from 1 January 2027 are not moved to the best offer on 1 April 2027 (2.2, 2.7). Source: https://www.arera.it/fileadmin/allegati/docs/26/262-2026-R-eel.pdf . Date: none beyond the act. Status: VERIFIED 2026-12-10 (that the December mailing is completed: UNVERIFIED)
- 8.8 Non-domestic STG customers are also addressed: art. 2.4(b) and 3.6(d) of delibera 262/2026 provide a non-domestic calculation of the annual spend and the contract section for non-domestic customers; the ARERA STG consumer page still does not say what happens to businesses on 1 April 2027 (FG 5.5 stays UNVERIFIED as consumer-page wording). Source: https://www.arera.it/fileadmin/allegati/docs/26/262-2026-R-eel.pdf . Status: VERIFIED as act text; consumer wording UNVERIFIED
- 8.9 MASE note "Energia, MASE al lavoro per prorogare le tutele graduali fino al 2027": the ministry "sta valutando" measures to extend the STG conditions to 31 December 2027 (domestic non-vulnerable customers, microimprese, PMI); hypotheses only. Source: https://www.mase.gov.it/portale/-/energia-mase-al-lavoro-per-prorogare-le-tutele-graduali-fino-al-2027 . Date: page footer "Ultimo aggiornamento 12.10.2026". Status: VERIFIED as a MASE statement of intent; the extension itself UNVERIFIED (no decree found: Gazzetta Ufficiale Serie Generale n. 263 to 286, 11 Nov to 9 Dec 2026, zero mentions of "tutele graduali")
- 8.10 Glossary guide "Guida alla lettura delle voci di spesa": the page lists eight rows (materia energia, trasporto e gestione del contatore, oneri di sistema, ricalcoli, altre partite, bonus sociale, imposte, canone TV); ricalcoli, altre partite, bonus sociale and canone TV are each marked "presente solo nelle bollette in cui...". It never says "quattro voci" (corrects the wording of FG 5.19). Source: https://www.arera.it/bolletta/guida-alla-lettura-delle-voci-di-spesa . Date: none shown. Status: VERIFIED 2026-12-10
- 8.11 GME glossary defines PSV as "il sistema per scambi/cessioni di gas al Punto di Scambio Virtuale - modulo PSV, di cui alla Deliberazione dell’Autorità n. 22/04, organizzato e gestito da Snam Rete Gas" (the system, refines FG 5.15). Source: https://www.mercatoelettrico.org/Home/Glossario . Date: none shown. Status: VERIFIED 2026-12-10
- 8.12 FG 5.10 date update: the ARERA PLACET page now shows "pagina aggiornata il 2 dicembre 2026" (earlier read: 3 November 2026); facts used are unchanged. Source: https://www.arera.it/consumatori/offerte-standard-per-i-clienti-finali-placet . Status: VERIFIED 2026-12-10
- 8.13 FG 1.10 / 1.8 / 1.11 re-check: the ARERA gas atlante page on switching times and ripensamento is unchanged ("da uno a due mesi"; 14 and 30 days). Source: https://www.arera.it/atlante-per-il-consumatore/gas/il-mercato-dellenergia/il-mercato-libero/quanto-tempo-serve-per-passare-dal-vecchio-al-nuovo-venditore . Status: VERIFIED 2026-12-10

## What I could not read

- normattiva.it: not consulted.
- camera.it committee record (amendment mentioned in a search snippet): empty response.
- Gazzetta Ufficiale issues before 11 Nov 2026 (except 30 Sep) and the issue of 10 Dec 2026: not searched.
- Anything proving that luce switches already complete in 24 hours in practice: not found.
- The ARERA delibera pages show one anomaly: the "Atti e provvedimenti" list showed a determina dated 30/12/2026 (106/DAGR/2026), a future date relative to today; irrelevant to the guides, noted only.
