# Orub Blocks

**English** · [Italiano](#italiano)

Content blocks for the [Orub Starter Theme](https://github.com/BurOrub/StarterThemeWP), built as native WordPress blocks (React in the editor, PHP on the site). No other plugin needed.

- **Blocks**: 27 blocks (heroes, sliders, sections, team, reviews, map, contacts, portfolio, real estate…). Full list with a short description and the field names: [BLOCCHI.md](BLOCCHI.md).
- **Editing**: side panel in the editor, or the pencil in the block toolbar: a wide window; changes are applied to the block only when you press *Save*.
- **Requires**: the Orub Starter Theme (the blocks use its functions, styles and scripts).
- **Install**: download the latest [release](../../releases/latest) (`starter-blocks.zip`), upload it in *Plugins → Add New → Upload*, activate.
- **Build** (only to change the editor code): `sh build.sh` compiles `src/index.jsx` into `build/index.js` using the theme's `esbuild` (no `npm install` here).
- Block data keeps the format of the previous blocks, so existing pages keep working.
- **Updates**: the plugin checks the latest release of [StarterBlocksWP](https://github.com/BurOrub/StarterBlocksWP) on GitHub (every 6 hours) and WordPress shows the usual update notice. On a local development copy (a folder with `.git` on a `.local`, `.test` or `localhost` site) no notice is shown. To turn it off: `define( 'STARTER_BLOCKS_UPDATE_REPO', '' );` in `wp-config.php`.

---

## Italiano

Blocchi di contenuto per lo [Orub Starter Theme](https://github.com/BurOrub/StarterThemeWP), come blocchi nativi di WordPress (React nell'editor, PHP sul sito). Non serve nessun altro plugin.

- **Blocchi**: 27 blocchi (hero, slider, sezioni, team, recensioni, mappa, contatti, portfolio, immobili…). Elenco completo con una breve descrizione e i nomi dei campi: [BLOCCHI.md](BLOCCHI.md).
- **Modifica**: pannello laterale nell'editor, oppure la matita nella barra del blocco: una finestra larga; le modifiche si applicano al blocco solo premendo *Salva*.
- **Richiede**: lo Orub Starter Theme (i blocchi usano le sue funzioni, i suoi stili e i suoi script).
- **Installazione**: scarica l'ultima [release](../../releases/latest) (`starter-blocks.zip`), caricala da *Plugin → Aggiungi nuovo → Carica*, attiva.
- **Compilazione** (solo per cambiare il codice dell'editor): `sh build.sh` compila `src/index.jsx` in `build/index.js` con `esbuild` del tema (qui non serve `npm install`).
- I dati dei blocchi mantengono il formato dei blocchi precedenti, quindi le pagine già fatte continuano a funzionare.
- **Aggiornamenti**: il plugin controlla l'ultima release di [StarterBlocksWP](https://github.com/BurOrub/StarterBlocksWP) su GitHub (ogni 6 ore) e WordPress mostra la notifica normale. Sulla copia di sviluppo in locale (cartella con `.git` su un sito `.local`, `.test` o `localhost`) la notifica non compare. Per spegnerlo: `define( 'STARTER_BLOCKS_UPDATE_REPO', '' );` in `wp-config.php`.
