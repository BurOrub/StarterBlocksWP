<?php
/**
 * Testi della finestra "Visualizza dettagli" (pagina Plugin e Aggiornamenti), in italiano e in inglese.
 * Si sceglie la lingua dell'utente: italiano se il suo pannello è in italiano, altrimenti inglese.
 *
 * @package Starter_Blocks_POC
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

return array(
	'it' => array(
		'description'  => '<p><strong>Orub Blocks</strong> contiene i blocchi dei contenuti di Orub Starter Theme: blocchi nativi di WordPress, che si inseriscono nell\'editor come quelli normali. Non servono altri plugin, nemmeno ACF.</p>
<h3>Cosa contiene</h3>
<ul>
<li><strong>29 blocchi pronti</strong>, nel gruppo <em>Orub</em> dell\'editor: hero (con foto, video, slider o slideshow), intestazione della pagina, sezioni affiancate, testo affiancato, due riquadri, striscia valori, slider, team, recensioni, Instagram, ultimi articoli, prodotti in evidenza, contatti con modulo, mappa.</li>
<li><strong>Elenco con sfondo:</strong> i nomi di progetti, immobili, articoli o altri contenuti in grande; al passaggio del mouse lo sfondo diventa la copertina o il video della voce.</li>
<li><strong>Blocchi del Portfolio:</strong> elenco dei progetti (griglia, elenco, slider e caroselli) e i blocchi della scheda del progetto (testata, testo, media, crediti).</li>
<li><strong>Blocchi degli Immobili:</strong> hero della home con ricerca, immobili in evidenza, elenco con filtri.</li>
<li><strong>Campi di Portfolio e Immobili</strong> (cliente, anno, prezzo, superficie, galleria…), al posto di quelli di ACF.</li>
</ul>
<h3>Come si usa</h3>
<p>Ogni blocco si compila dal pannello a destra oppure dalla matita nella barra del blocco, che apre una finestra larga. Le modifiche si applicano al blocco quando premi <em>Salva</em>. Con Orub Live i testi e le immagini dei blocchi si modificano anche direttamente dal sito.</p>
<h3>Il progetto</h3>
<p>Fa parte di <strong>Orub Starter</strong>, il sistema per costruire siti WordPress ideato e sviluppato da <a href="https://buranidenis.com">Denis Burani</a>: Orub Starter Theme, Orub Child Theme e i plugin Orub Blocks, Orub Live, Orub Security e Orub Lingue.</p>',
		'installation' => '<ol>
<li>Con Orub Starter Theme attivo, vai in <em>Aspetto → Installa plugin</em> e installa <strong>Orub Blocks</strong>: è richiesto dal tema.</li>
<li>In alternativa scarica <code>starter-blocks.zip</code> dall\'ultima release su GitHub e caricalo da <em>Plugin → Aggiungi nuovo → Carica plugin</em>.</li>
<li>Attiva il plugin: i blocchi compaiono nel gruppo <em>Orub</em> dell\'editor.</li>
</ol>
<p><strong>Requisiti:</strong> Orub Starter Theme (i blocchi usano le sue funzioni, i suoi stili e i suoi script).</p>
<p><strong>Aggiornamenti:</strong> arrivano da GitHub come per un plugin normale, con la notifica in <em>Bacheca → Aggiornamenti</em>.</p>',
		'faq'          => '<h4>Cosa succede se lo disattivo?</h4>
<p>Le pagine non perdono i contenuti, ma i blocchi non vengono più mostrati e mancano i campi di Portfolio e Immobili. Il tema mostra un avviso finché il plugin non è di nuovo attivo.</p>
<h4>Serve ACF?</h4>
<p>No. I campi dei blocchi e delle schede sono gestiti dal plugin.</p>
<h4>Posso aggiungere blocchi miei?</h4>
<p>Sì, nel tema figlio: nella cartella <code>esempi</code> di Orub Child Theme c\'è un blocco di esempio da copiare.</p>
<h4>Funziona con altri temi?</h4>
<p>No, è fatto per Orub Starter Theme.</p>',
		'changelog'    => '<h4>0.3.10</h4><ul><li>Pannello dei blocchi in inglese quando WordPress non è in italiano (blocchi React e campi).</li><li>Immobili — Elenco: scelta delle colonne dei filtri su desktop (2, 3 o 4). Richiede Orub Starter Theme 1.0.27.</li></ul><h4>0.3.9</h4><ul><li>Immobili — Elenco: scheda Filtri per scegliere quali filtri mostrare; nuovi filtri Camere da letto, Classe energetica e Caratteristiche (solo quelle usate). Scheda immobile: Box auto, Portineria, Garage e Domotica con valori a tendina. Richiede Orub Starter Theme 1.0.26.</li></ul><h4>0.3.8</h4><ul><li>Nuovo blocco Immobili — Mappa, con filtri e informazioni al clic. Posizione sulla mappa nella scheda dell\'immobile, anche approssimativa. Richiede Orub Starter Theme 1.0.23.</li></ul>
<h4>0.3.7</h4><ul><li>Nuovo blocco Elenco con sfondo, per Portfolio, Immobili, Articoli e gli altri tipi di contenuto. Richiede Orub Starter Theme 1.0.22.</li></ul>
<h4>0.3.6</h4><ul><li>Finestra dei dettagli completa, in italiano e in inglese: descrizione, installazione, domande frequenti e novità.</li></ul>
<h4>0.3.5</h4><ul><li>Nuovo nome Orub Blocks, con icona e banner.</li></ul>
<h4>0.3.4</h4><ul><li>"Verifica di nuovo" trova subito la versione nuova.</li></ul>
<h4>0.3.3</h4><ul><li>Elenco servizi modificabile da Orub Live e traducibile.</li></ul>
<h4>0.3.2</h4><ul><li>Aggiornamenti automatici da GitHub.</li></ul>
<h4>0.3.1</h4><ul><li>Blocco Hero con slideshow.</li></ul>
<h4>0.3.0</h4><ul><li>Elenco progetti con slider e caroselli; link con testo e icona; icona sui pulsanti.</li></ul>
<h4>0.2.0</h4><ul><li>Blocchi e campi senza ACF: 26 blocchi in React, campi di Portfolio e Immobili.</li></ul>',
	),
	'en' => array(
		'description'  => '<p><strong>Orub Blocks</strong> holds the content blocks of Orub Starter Theme: native WordPress blocks, added in the editor like the standard ones. No other plugin is needed, not even ACF.</p>
<h3>What it includes</h3>
<ul>
<li><strong>29 ready-made blocks</strong>, in the editor\'s <em>Orub</em> group: heroes (with photo, video, slider or slideshow), page header, side-by-side sections, side-by-side text, two boxes, values strip, slider, team, reviews, Instagram, latest posts, featured products, contacts with form, map.</li>
<li><strong>List with background:</strong> the names of projects, properties, posts or other content in large type; on hover the background becomes the item\'s cover or video.</li>
<li><strong>Portfolio blocks:</strong> project list (grid, list, sliders and carousels) and the blocks of the project page (header, text, media, credits).</li>
<li><strong>Real estate blocks:</strong> home hero with search, featured properties, list with filters.</li>
<li><strong>Portfolio and Real estate fields</strong> (client, year, price, surface, gallery…), instead of the ACF ones.</li>
</ul>
<h3>How to use it</h3>
<p>Each block is filled in from the panel on the right or from the pencil in the block toolbar, which opens a wide window. Changes are applied to the block when you press <em>Save</em>. With Orub Live, block texts and images can also be edited straight from the site.</p>
<h3>The project</h3>
<p>Part of <strong>Orub Starter</strong>, the system for building WordPress sites designed and developed by <a href="https://buranidenis.com">Denis Burani</a>: Orub Starter Theme, Orub Child Theme and the Orub Blocks, Orub Live, Orub Security and Orub Lingue plugins.</p>',
		'installation' => '<ol>
<li>With Orub Starter Theme active, go to <em>Appearance → Install Plugins</em> and install <strong>Orub Blocks</strong>: the theme requires it.</li>
<li>Or download <code>starter-blocks.zip</code> from the latest release on GitHub and upload it in <em>Plugins → Add New → Upload Plugin</em>.</li>
<li>Activate the plugin: the blocks appear in the editor\'s <em>Orub</em> group.</li>
</ol>
<p><strong>Requires:</strong> Orub Starter Theme (the blocks use its functions, styles and scripts).</p>
<p><strong>Updates:</strong> they come from GitHub like for a normal plugin, with the notice in <em>Dashboard → Updates</em>.</p>',
		'faq'          => '<h4>What happens if I deactivate it?</h4>
<p>Pages keep their content, but the blocks are no longer shown and the Portfolio and Real estate fields are missing. The theme shows a notice until the plugin is active again.</p>
<h4>Do I need ACF?</h4>
<p>No. The fields of blocks and records are handled by the plugin.</p>
<h4>Can I add my own blocks?</h4>
<p>Yes, in the child theme: the <code>esempi</code> folder of Orub Child Theme has a sample block to copy.</p>
<h4>Does it work with other themes?</h4>
<p>No, it is made for Orub Starter Theme.</p>',
		'changelog'    => '<h4>0.3.10</h4><ul><li>Block panels in English when WordPress is not in Italian (React blocks and fields).</li><li>Real estate — List: choose the filter columns on desktop (2, 3 or 4). Requires Orub Starter Theme 1.0.27.</li></ul><h4>0.3.9</h4><ul><li>Real estate — List: Filters tab to choose which filters to show; new Bedrooms, Energy class and Features filters (only the ones in use). Property record: Garage box, Concierge, Garage and Home automation with drop-down values. Requires Orub Starter Theme 1.0.26.</li></ul><h4>0.3.8</h4><ul><li>New Real estate — Map block, with filters and details on click. Map position in the property page, approximate if you prefer. Requires Orub Starter Theme 1.0.23.</li></ul>
<h4>0.3.7</h4><ul><li>New List with background block, for Portfolio, Real estate, Posts and the other content types. Requires Orub Starter Theme 1.0.22.</li></ul>
<h4>0.3.6</h4><ul><li>Complete details window, in Italian and English: description, installation, FAQ and changes.</li></ul>
<h4>0.3.5</h4><ul><li>New name Orub Blocks, with icon and banner.</li></ul>
<h4>0.3.4</h4><ul><li>"Check again" finds the new version right away.</li></ul>
<h4>0.3.3</h4><ul><li>Services list editable with Orub Live and translatable.</li></ul>
<h4>0.3.2</h4><ul><li>Automatic updates from GitHub.</li></ul>
<h4>0.3.1</h4><ul><li>Hero block with slideshow.</li></ul>
<h4>0.3.0</h4><ul><li>Project list with sliders and carousels; links with text and icon; icon on buttons.</li></ul>
<h4>0.2.0</h4><ul><li>Blocks and fields without ACF: 26 blocks in React, Portfolio and Real estate fields.</li></ul>',
	),
);
