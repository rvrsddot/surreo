# KIAMA Immobiliare · slideshow per ledwall

Mostra a rotazione gli immobili in vendita di [kiamaimmobiliare.com](https://www.kiamaimmobiliare.com/immobili-in-vendita/):
un mosaico di 4 case, ognuna nel formato della sua prima foto, con nome, prezzo e QR code che apre la scheda sul sito.
La casa selezionata diventa la più grande e cambia ogni 5 secondi.

## Sul ledwall
Aprire https://surreostudio.com/kiama-ledwall/ in Chrome e fare doppio clic per lo schermo intero.

| Opzione | Effetto |
|---|---|
| `?secondi=8` | ogni casa resta selezionata 8 secondi (predefinito 5) |
| `?ogni=5` | uno stacco ogni 5 gruppi di case (predefinito 3) |

Tra un gruppo e l'altro, ogni 3 gruppi, compare a turno il logo o la schermata «AGENZIA IMMOBILIARE».
Gli annunci comparsi negli ultimi 7 giorni hanno il tondo «NUOVO».

## Pagine
- `index.html` — la cornice che resta aperta sul ledwall e mostra `schermo.html`.
- `schermo.html` — il ledwall vero. A ogni stacco controlla se online ne è uscita una versione nuova
  e, se sì, si ricarica da solo dentro la cornice, senza uscire dallo schermo intero.
- `verticale.html` — anteprima del ledwall verticale 1080 × 1920, rimpicciolita per stare nella finestra.
- `vecchio.html` — il ledwall di prima, un annuncio alla volta.

## Aggiornamento dei dati
`aggiorna.py` (workflow `.github/workflows/aggiorna-kiama.yml` del repo SURREO) legge il sito e riscrive `data/immobili.json`;
in `data/visti.json` segna il giorno in cui ogni annuncio è comparso. GitHub lo esegue da solo quattro volte al giorno
(scheda **Actions** → *Aggiorna immobili* → *Run workflow* per forzarlo). La pagina rilegge i dati a ogni giro completo.

Se il sito cambia struttura il lettore si ferma senza cancellare i dati precedenti.
