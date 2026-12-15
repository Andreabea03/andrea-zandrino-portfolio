# Andrea B. Zandrino — Portfolio

Sito portfolio di Andrea B. Zandrino, Data Scientist. Sito statico (HTML, CSS e JS senza librerie esterne, nessun passaggio di build), bilingue EN/IT (inglese di default).

## Struttura

```
index.html              pagina unica: hero, chi sono, percorso, tesi, competenze, progetti, contatti
assets/css/style.css    stile e palette (variabili CSS in :root)
assets/js/i18n.js       TUTTI i testi IT/EN + contenuti strutturati (esperienze, dati della tesi, citazioni, competenze)
assets/js/charts.js     grafici SVG (Gantt, box-plot, barre, heatmap, linee, grafo competenze)
assets/js/main.js       lingua, animazioni allo scroll, contatori, hero k-means, evidenziatore NLP
assets/cv/              CV in PDF (IT/EN), unici file che contengono il numero di telefono
assets/thesis/          tesi in PDF
projects/               spazio per i progetti futuri
```

## Modificare i contenuti

- **Testi**: cerca la chiave in `assets/js/i18n.js` e modifica sia `it` che `en`.
- **Nuova esperienza**: aggiungila sia in `CONTENT.timeline` (Gantt) sia in `CONTENT.experience` (card).
- **Nuovo progetto**: duplica la card `.project` in `index.html`, nella sezione `#projects`.
- **Colori**: variabili in `:root` in `style.css`; i colori dei grafici sono nell'oggetto `C` in `charts.js`.

I grafici della tesi usano solo valori presi dalle tabelle della tesi (Tabelle 3, 5, 7, 9 e 10).

## Anteprima locale

Basta aprire `index.html` nel browser, oppure:

```
python -m http.server 8000
```

## Pubblicazione (GitHub Pages)

1. Pubblica il repository su GitHub.
2. Settings → Pages → Source: *Deploy from a branch*, branch `main`, cartella `/ (root)`.
3. Il sito sarà su `https://<utente>.github.io/<nome-repo>/`.
