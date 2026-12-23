# Orub Blocks

**English** · [Italiano](#italiano)

Content blocks for the [Orub Starter Theme](https://github.com/BurOrub/StarterThemeWP), built as native WordPress blocks (React in the editor, PHP on the site). No other plugin needed.

- **Blocks**: 29 blocks (heroes, sliders, sections, team, reviews, map, contacts, portfolio, real estate…). Full list with a short description and the field names: [BLOCCHI.md](BLOCCHI.md).
- **New in 0.3.10 – English panels and filter columns**: block panels and fields are shown in English when WordPress is not in Italian; in *Real estate — List* you choose 2, 3 or 4 filter columns on desktop. Requires Orub Starter Theme 1.0.27 or later.
- **New in 0.3.9 – Real estate: List filters**: a *Filters* tab in the block to switch each filter on or off (4 per row), and new filters: bedrooms, energy class ("B or better") and features (multi-select, only those used by at least one property, read by itself from the record's field). In the property record, Garage box, Concierge, Garage and Home automation have drop-down values. Requires Orub Starter Theme 1.0.26 or later.
- **New in 0.3.8 – Real estate: Map** (*Immobili — Mappa*): the properties on a map, with colored buttons and drop-downs that filter by contract, type, construction status and area, nearby properties grouped, and a card with photo, price and link on click. Free maps (OpenFreeMap, OpenStreetMap data), no keys and no cookies, loaded only when the map is about to appear. The position is set in the property page by searching the address or moving the marker; it can be approximate. Requires Orub Starter Theme 1.0.23 or later.
- **New in 0.3.7 – List with background** (*Elenco con sfondo*): large names one below the other; on hover (or while scrolling, on phones) the background becomes the item's cover or video. Works with Portfolio, Real estate, Posts and any other public content type (not products). Initial background of your choice (palette color or image), role/category/area always visible or only on hover, description beside it, HTML tag and size picked from the theme's own. Requires Orub Starter Theme 1.0.22 or later.
- **Editing**: side panel in the editor, or the pencil in the block toolbar: a wide window; changes are applied to the block only when you press *Save*.
- **Requires**: the Orub Starter Theme (the blocks use its functions, styles and scripts).
- **Install**: download the latest [release](../../releases/latest) (`starter-blocks.zip`), upload it in *Plugins → Add New → Upload*, activate.
- **Build** (only to change the editor code): `sh build.sh` compiles `src/index.jsx` into `build/index.js` using the theme's `esbuild` (no `npm install` here).
- Block data keeps the format of the previous blocks, so existing pages keep working.
- **Updates**: the plugin checks the latest release of [StarterBlocksWP](https://github.com/BurOrub/StarterBlocksWP) on GitHub (every 6 hours) and WordPress shows the usual update notice. On a local development copy (a folder with `.git` on a `.local`, `.test` or `localhost` site) no notice is shown. To turn it off: `define( 'STARTER_BLOCKS_UPDATE_REPO', '' );` in `wp-config.php`.

---

## Italiano

Blocchi di contenuto per lo [Orub Starter Theme](https://github.com/BurOrub/StarterThemeWP), come blocchi nativi di WordPress (React nell'editor, PHP sul sito). Non serve nessun altro plugin.

- **Blocchi**: 29 blocchi (hero, slider, sezioni, team, recensioni, mappa, contatti, portfolio, immobili…). Elenco completo con una breve descrizione e i nomi dei campi: [BLOCCHI.md](BLOCCHI.md).
- **Novità della 0.3.10 – pannelli in inglese e colonne dei filtri**: pannelli e campi dei blocchi in inglese quando WordPress non è in italiano; in *Immobili — Elenco* si scelgono 2, 3 o 4 colonne di filtri su desktop. Richiede Orub Starter Theme 1.0.27 o successivo.
- **Novità della 0.3.9 – Immobili: filtri dell'elenco**: una scheda *Filtri* nel blocco per accendere o spegnere ogni filtro (4 per riga), e nuovi filtri: camere da letto, classe energetica ("B o migliore") e caratteristiche (a più scelte, solo quelle usate da almeno un immobile, lette da sole dal campo della scheda). Nella scheda dell'immobile Box auto, Portineria, Garage e Domotica hanno valori a tendina. Richiede Orub Starter Theme 1.0.26 o successivo.
- **Novità della 0.3.8 – Immobili: Mappa**: gli immobili su una mappa, con pulsanti colorati e tendine per filtrare per contratto, tipologia, stato dei lavori e zona, immobili vicini raggruppati e scheda con foto, prezzo e link al clic. Mappe gratuite (OpenFreeMap, dati OpenStreetMap), senza chiavi né cookie, caricate solo quando la mappa sta per comparire. La posizione si mette nella scheda dell'immobile cercando l'indirizzo o spostando il segnaposto, e può essere approssimativa. Richiede Orub Starter Theme 1.0.23 o successivo.
- **Novità della 0.3.7 – Elenco con sfondo**: nomi grandi uno sotto l'altro; al passaggio del mouse (o scorrendo, su telefono) lo sfondo diventa la copertina o il video della voce. Funziona con Portfolio, Immobili, Articoli e ogni altro tipo di contenuto pubblico (non i prodotti). Sfondo iniziale a scelta (colore della palette o immagine), ruolo, categoria o zona sempre visibile o solo al passaggio, descrizione di fianco, tag HTML e dimensione scelti tra quelli del tema. Richiede Orub Starter Theme 1.0.22 o successivo.
- **Modifica**: pannello laterale nell'editor, oppure la matita nella barra del blocco: una finestra larga; le modifiche si applicano al blocco solo premendo *Salva*.
- **Richiede**: lo Orub Starter Theme (i blocchi usano le sue funzioni, i suoi stili e i suoi script).
- **Installazione**: scarica l'ultima [release](../../releases/latest) (`starter-blocks.zip`), caricala da *Plugin → Aggiungi nuovo → Carica*, attiva.
- **Compilazione** (solo per cambiare il codice dell'editor): `sh build.sh` compila `src/index.jsx` in `build/index.js` con `esbuild` del tema (qui non serve `npm install`).
- I dati dei blocchi mantengono il formato dei blocchi precedenti, quindi le pagine già fatte continuano a funzionare.
- **Aggiornamenti**: il plugin controlla l'ultima release di [StarterBlocksWP](https://github.com/BurOrub/StarterBlocksWP) su GitHub (ogni 6 ore) e WordPress mostra la notifica normale. Sulla copia di sviluppo in locale (cartella con `.git` su un sito `.local`, `.test` o `localhost`) la notifica non compare. Per spegnerlo: `define( 'STARTER_BLOCKS_UPDATE_REPO', '' );` in `wp-config.php`.
