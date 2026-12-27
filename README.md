# Link ed2k per eMule (DDUnlimited)

Piccola estensione per Chrome ed Edge che fa funzionare di nuovo i link `ed2k://` su DDUnlimited: un clic e il link si apre in eMule.

## Il problema

I browser recenti basati su Chromium considerano non valido un indirizzo come `ed2k://|file|...`, perché il carattere `|` non è ammesso subito dopo `://`. Il clic quindi non fa nulla e a eMule non arriva niente, anche se eMule e Windows sono configurati bene.

## La soluzione

Quando clicchi un link ed2k, l'estensione codifica i caratteri vietati (per esempio `|` diventa `%7C`). Il link torna valido per il browser, ed eMule lo riconverte da solo quando lo riceve.

## Installazione

1. Scarica il progetto: **Code → Download ZIP**, poi estrai lo ZIP in una cartella che non sposterai.
2. Apri `chrome://extensions` (in Edge `edge://extensions`).
3. Attiva la **Modalità sviluppatore**.
4. Premi **Carica estensione non pacchettizzata** e scegli la cartella `estensione`, quella che contiene `manifest.json`. Nella finestra di scelta può sembrare vuota: è normale.
5. Ricarica la pagina di DDUnlimited e clicca un link ed2k. Se il browser chiede di aprire eMule, conferma.

Serve eMule installato e associato ai link ed2k.

## Privacy

L'estensione agisce solo su `ddunlimited.net`, non chiede altri permessi, non raccoglie dati e non si collega a nessun server. Il codice è tutto in [`estensione/ed2k.js`](estensione/ed2k.js).

## Limiti

- Corregge i singoli link cliccati. Eventuali pulsanti che aggiungono più link insieme potrebbero non funzionare.
- Provata su Windows 11 con Chrome 159 ed eMule 0.70b. In Edge 159 è stata provata la correzione del link, non l'apertura in eMule.
- Per usarla su un altro sito, aggiungi il suo indirizzo a `matches` in `estensione/manifest.json`.

## Licenza

[MIT](LICENSE)
