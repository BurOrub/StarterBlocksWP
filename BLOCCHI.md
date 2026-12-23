# Blocchi / Blocks

**29 blocchi** del plugin Starter Blocks (nome `starter-theme/<cartella>`). Per ognuno: cosa fa e i campi del pannello di modifica (nome del campo e tipo). I campi «tag HTML» (`*_tag`: occhiello e titolo possono essere H1–H6, span o p) non sono elencati. Elenco generato dai file `block.json` e `fields.json`; per le condizioni di visibilità di ogni campo vedi `fields.json`.

| Blocco | Nome | Cosa fa |
|---|---|---|
| Contatti | `contatti` | Elenco dei recapiti (dai dati del footer) e modulo di contatto. |
| Immobili — Elenco | `elenco-immobili` | Tutti gli immobili con filtri (GET, senza AJAX), 9 per pagina con paginazione. |
| Elenco con sfondo | `elenco-sfondo` | Nomi grandi uno sotto l'altro: al passaggio del mouse (o scorrendo, su telefono) lo sfondo diventa la copertina o il video del contenuto. Portfolio, immobili, articoli e ogni altro tipo di contenuto. |
| Hero con foto e video | `hero-media` | Apertura della pagina: occhiello (H1 piccolo), titolo (H2 grande), testo, due pulsanti, foto dei clienti e a destra una foto e un video verticale con due etichette. |
| Hero con slider | `hero-slider` | Foto a tutta larghezza che cambiano in dissolvenza, titolo, testo e pulsante. |
| Hero con slideshow | `hero-slideshow` | Foto a tutta altezza che cambiano in dissolvenza con uno zoom lento; titolo e testo fissi in basso a sinistra, frecce e barrette a destra. |
| Hero testo + foto | `hero-split` | Prima sezione della pagina: occhiello, titolo, testo, due pulsanti e una foto a lato. |
| Hero con video | `hero-video` | Video a tutta larghezza (muto, in ciclo) con velo scuro, titolo, testo e pulsante: alternativa alla hero con slider. |
| Immobili — Hero home | `immobili-hero-home` | Prima sezione della home: testo, pulsanti, immagine e card dell'immobile in |
| Immobili — In evidenza | `immobili-in-evidenza` | Griglia con i 3 immobili più recenti con Evidenza = In evidenza home. |
| Immobili — Mappa | `immobili-mappa` | Gli immobili su una mappa, con filtri per categoria e le informazioni al clic. |
| Instagram | `instagram` | Foto statiche dal profilo con link (nessun collegamento esterno). |
| Intestazione pagina | `intestazione-pagina` | Occhiello, titolo H1 e paragrafo in cima alla pagina, con briciole di pane. |
| Mappa | `mappa` | Mappa Google a tutta larghezza con pulsante per le indicazioni. |
| Due riquadri | `missione-visione` | Due (o più) riquadri affiancati su sfondo chiaro; il secondo evidenziato con il colore d'accento. |
| Prodotti in evidenza | `prodotti-in-evidenza` | Griglia di prodotti WooCommerce con la card del negozio. |
| Elenco progetti | `progetti` | Griglia dei progetti del portfolio con le schede delle categorie: mettila in una pagina (es. Portfolio). |
| Progetto — crediti | `progetto-crediti` | Elenco di ruoli e nomi dei collaboratori di un progetto. |
| Progetto — media | `progetto-media` | Immagini e video di una scheda progetto in 1, 2 o 3 colonne: per ogni elemento si sceglie se è un'immagine o un video. |
| Progetto — testata | `progetto-testata` | Anteprima in sola lettura di copertina, titolo e dati del progetto, presa dai dettagli del progetto. Non si stampa nel sito: la scheda mostra già la testata. |
| Progetto — testo | `progetto-testo` | Blocco di testo di una scheda progetto: occhiello (es. Contesto), titolo e paragrafi. |
| Recensioni | `recensioni` | Carosello di recensioni con 5 stelle, scorrevole con le frecce. |
| Sezione affiancata | `sezione-affiancata` | Foto (1 o 2) accanto a un testo scritto con i blocchi di Gutenberg (titolo, paragrafi, pulsanti). |
| Sezione voci | `sezione-voci` | Titolo e un elenco di voci: numerato, a card, a icone o a passi. |
| Slider | `slider` | Slider singolo o carosello di immagini: quante vedere per dispositivo, anteprima delle vicine, distanza, frecce, paginazione e autoplay. |
| Striscia valori | `striscia-valori` | Riga di voci con icona e titolo (es. garanzia, spedizione, assistenza). |
| Team | `team` | Griglia delle persone del team: foto quadrata, nome, ruolo e breve bio. |
| Testo affiancato | `testo-affiancato` | Testo e fino a 2 foto composte, affiancati. |
| Ultimi articoli | `ultimi-articoli` | Gli articoli più recenti (anche di una sola categoria) con la card del blog. |

## Contatti (`starter-theme/contatti`)

Elenco dei recapiti (dai dati del footer) e modulo di contatto.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello | `occhiello` | testo |
| Titolo | `titolo` | testo |
| Recapiti | `recapiti` | ripetitore |
| ↳ Icona | `icona` | icona |
| ↳ Testo | `testo` | testo |
| Shortcode del form | `shortcode_form` | testo |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Immobili — Elenco (`starter-theme/elenco-immobili`)

Tutti gli immobili con filtri (GET, senza AJAX), 9 per pagina con paginazione.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello (titolo SEO) | `occhiello` | testo |
| Titolo grande | `titolo` | testo |
| Testo introduttivo | `testo` | testo lungo |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Filtri (scheda, 4 colonne): Cerca, Tipologia, Contratto, Stato dei lavori, Zona, Prezzo, Superficie, Locali, Camere da letto, Bagni, Classe energetica, Caratteristiche | `filtro_ricerca`, `filtro_tipologia`, `filtro_contratto`, `filtro_stato_lavori`, `filtro_zona`, `filtro_prezzo`, `filtro_superficie`, `filtro_locali`, `filtro_camere`, `filtro_bagni`, `filtro_classe_energetica`, `filtro_caratteristiche` | sì/no (accesi di base) |
| Classi CSS personalizzate | `classi_custom` | testo |

## Elenco con sfondo (`starter-theme/elenco-sfondo`)

Nomi grandi uno sotto l'altro: al passaggio del mouse (o scorrendo, su telefono) lo sfondo diventa la copertina o il video del contenuto. Portfolio, immobili, articoli e ogni altro tipo di contenuto.

| Campo | Nome | Tipo |
|---|---|---|
| Cosa mostrare | `tipo` | tipo di contenuto |
| Quali | `quali` | pulsanti— Tutti, Per categoria, Scelti a mano |
| Categorie | `categorie` | categorie |
| Voci scelte | `voci` | contenuti scelti |
| Quante voci | `numero` | numero |
| Ordine | `ordine` | scelta— Prima i più recenti, Alfabetico, Campo “Ordine” del contenuto |
| Immagine per chi non ha la copertina | `immagine_riserva` | foto |
| Pulsante in fondo | `link` | link |
| Stile del pulsante | `link_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2, Chiaro (sopra le foto) |
| Dimensione del nome | `titolo_dimensione` | scelta— {'display': 'Titolo grande (hero) — 56–104 px', 'title-1': 'Titolo 1 (H1) — 44–80 px', 'title-2': 'Titolo 2 (H2) — 36–56 px', 'title-3': 'Titolo 3 (H3) — 28–40 px', 'title-4': 'Titolo 4 (H4) — 24–32 px', 'title-5': 'Titolo 5 (H5) — 18–20 px', 'eyebrow': 'Titolo 6 / etichetta (H6) — 13 px'}, {'xx-large': 'XXL (frase in evidenza) — 32–52 px', 'x-large': 'XL (testo in evidenza) — 22–28 px', 'large': 'Grande (testo introduttivo) — 19–22 px', 'medium': 'Media (testo) — 17–18 px', 'small': 'Piccola — 15 px'} |
| Colore | `titolo_colore` | scelta— Predefinito |
| Colore della voce attiva | `titolo_colore_hover` | scelta— Predefinito |
| Nome in maiuscolo | `maiuscolo` | sì/no |
| Sotto il nome | `etichetta` | scelta— Niente, Categoria |
| Sotto il nome | `etichetta_immobile` | scelta— Niente, Contratto, Zona, Prezzo |
| Quando si vede | `etichetta_mostra` | scelta— Sempre, con la descrizione di fianco, Solo al passaggio |
| Descrizione (riassunto) al passaggio | `sottotitolo_mostra` | sì/no |
| Dimensione della riga sotto | `sottotitolo_dimensione` | scelta— {'display': 'Titolo grande (hero) — 56–104 px', 'title-1': 'Titolo 1 (H1) — 44–80 px', 'title-2': 'Titolo 2 (H2) — 36–56 px', 'title-3': 'Titolo 3 (H3) — 28–40 px', 'title-4': 'Titolo 4 (H4) — 24–32 px', 'title-5': 'Titolo 5 (H5) — 18–20 px', 'eyebrow': 'Titolo 6 / etichetta (H6) — 13 px'}, {'xx-large': 'XXL (frase in evidenza) — 32–52 px', 'x-large': 'XL (testo in evidenza) — 22–28 px', 'large': 'Grande (testo introduttivo) — 19–22 px', 'medium': 'Media (testo) — 17–18 px', 'small': 'Piccola — 15 px'} |
| Sfondo iniziale | `sfondo_iniziale` | pulsanti— Colore, Immagine |
| Colore iniziale | `sfondo_iniziale_colore` | scelta— Predefinito |
| Immagine iniziale | `sfondo_iniziale_immagine` | foto |
| Cambio dello sfondo | `animazione` | scelta— Dissolvenza, Tendina, Segui il mouse |
| Velo nero | `velo` | scelta— Leggero, Medio, Forte |
| Altezza minima | `altezza` | scelta— Schermo intero, 80% dello schermo, Quanto il contenuto |
| Allineamento | `allineamento` | pulsanti— A sinistra, Al centro |
| Lineetta accanto alla voce attiva | `lineetta` | sì/no |
| Classi CSS personalizzate | `classi_custom` | testo |

## Hero con foto e video (`starter-theme/hero-media`)

Apertura della pagina: occhiello (H1 piccolo), titolo (H2 grande), testo, due pulsanti, foto dei clienti e a destra una foto e un video verticale con due etichette.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello (H1 piccolo) | `occhiello` | testo |
| Titolo (H2 grande) | `titolo` | testo |
| Testo | `testo` | testo lungo |
| Pulsante principale | `cta_primaria` | link |
| Stile del pulsante | `cta_primaria_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Pulsante secondario | `cta_secondaria` | link |
| Stile del pulsante | `cta_secondaria_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Foto dei clienti (max 6) | `clienti` | galleria |
| Frase accanto alle foto | `clienti_testo` | testo |
| Foto (a destra) | `foto` | foto |
| Etichetta sotto la foto | `etichetta_foto` | testo |
| Colore dell'etichetta della foto | `colore_etichetta_foto` | scelta— Accento pulsanti (CTA), Accento social, Accento menu, Colore principale, Chiaro |
| Video verticale | `video` | file |
| Copertina del video | `copertina_video` | foto |
| Etichetta sotto il video | `etichetta_video` | testo |
| Colore dell'etichetta del video | `colore_etichetta_video` | scelta— Accento pulsanti (CTA), Accento social, Accento menu, Colore principale, Chiaro |
| Classi CSS personalizzate | `classi_custom` | testo |

## Hero con slider (`starter-theme/hero-slider`)

Foto a tutta larghezza che cambiano in dissolvenza, titolo, testo e pulsante.

| Campo | Nome | Tipo |
|---|---|---|
| Foto dello slider | `immagini` | galleria |
| Occhiello | `occhiello` | testo |
| Titolo (H1) | `titolo` | testo lungo |
| Testo | `testo` | testo lungo |
| Pulsante | `link` | link |
| Stile del pulsante | `link_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2, Chiaro (sopra le foto) |
| Secondo pulsante | `link_2` | link |
| Stile del pulsante | `link_2_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2, Chiaro (sopra le foto) |
| Secondi per foto | `durata` | numero |
| Classi CSS personalizzate | `classi_custom` | testo |

## Hero con slideshow (`starter-theme/hero-slideshow`)

Foto a tutta altezza che cambiano in dissolvenza con uno zoom lento; titolo e testo fissi in basso a sinistra, frecce e barrette a destra.

| Campo | Nome | Tipo |
|---|---|---|
| Foto | `immagini` | galleria |
| Titolo (H1) | `titolo` | testo lungo |
| Testo sotto il titolo | `testo` | testo lungo |
| Secondi per foto (0 = non cambia da sola) | `durata` | numero |
| Zoom lento sulle foto | `zoom` | sì/no |
| Mostra frecce e barrette | `navigazione` | sì/no |
| Punto focale verticale delle foto (%) | `fuoco_y` | numero |

## Hero testo + foto (`starter-theme/hero-split`)

Prima sezione della pagina: occhiello, titolo, testo, due pulsanti e una foto a lato.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello | `occhiello` | testo |
| Titolo (H1) | `titolo` | testo |
| Testo | `testo` | testo lungo |
| Pulsante principale | `cta_primaria` | link |
| Stile del pulsante | `cta_primaria_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Pulsante secondario | `cta_secondaria` | link |
| Stile del pulsante | `cta_secondaria_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Foto | `foto` | foto |
| Lato della foto | `lato_foto` | pulsanti— Sinistra, Destra |
| Classi CSS personalizzate | `classi_custom` | testo |

## Hero con video (`starter-theme/hero-video`)

Video a tutta larghezza (muto, in ciclo) con velo scuro, titolo, testo e pulsante: alternativa alla hero con slider.

| Campo | Nome | Tipo |
|---|---|---|
| Video | `video` | file |
| Copertina | `copertina` | foto |
| Occhiello | `occhiello` | testo |
| Titolo | `titolo` | testo lungo |
| Testo | `testo` | testo lungo |
| Pulsante | `link` | link |
| Stile del pulsante | `link_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2, Chiaro (sopra le foto) |
| Secondo pulsante | `link_2` | link |
| Stile del pulsante | `link_2_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2, Chiaro (sopra le foto) |
| Classi CSS personalizzate | `classi_custom` | testo |

## Immobili — Hero home (`starter-theme/immobili-hero-home`)

Prima sezione della home: testo, pulsanti, immagine e card dell'immobile in

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello (H1 della pagina) | `occhiello` | testo |
| Titolo grande | `titolo` | testo lungo |
| Testo | `testo` | testo lungo |
| Pulsante principale | `cta_primaria` | link |
| Stile del pulsante | `cta_primaria_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Pulsante secondario | `cta_secondaria` | link |
| Stile del pulsante | `cta_secondaria_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Classi CSS personalizzate | `classi_custom` | testo |

## Immobili — In evidenza (`starter-theme/immobili-in-evidenza`)

Griglia con i 3 immobili più recenti con Evidenza = In evidenza home.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello | `occhiello` | testo |
| Titolo grande | `titolo` | testo |
| Testo | `testo` | testo lungo |
| Link “Vedi tutti” | `link` | link |
| Stile del pulsante | `link_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Immobili — Mappa (`starter-theme/immobili-mappa`)

Gli immobili su una mappa, con filtri per categoria e le informazioni al clic.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello | `occhiello` | testo |
| Titolo | `titolo` | testo |
| Dimensione del titolo | `titolo_dimensione` | scelta— Predefinita del blocco, {'display': 'Titolo grande (hero) — 56–104 px', 'title-1': 'Titolo 1 (H1) — 44–80 px', 'title-2': 'Titolo 2 (H2) — 36–56 px', 'title-3': 'Titolo 3 (H3) — 28–40 px', 'title-4': 'Titolo 4 (H4) — 24–32 px', 'title-5': 'Titolo 5 (H5) — 18–20 px', 'eyebrow': 'Titolo 6 / etichetta (H6) — 13 px'}, {'xx-large': 'XXL (frase in evidenza) — 32–52 px', 'x-large': 'XL (testo in evidenza) — 22–28 px', 'large': 'Grande (testo introduttivo) — 19–22 px', 'medium': 'Media (testo) — 17–18 px', 'small': 'Piccola — 15 px'} |
| Testo | `testo` | testo lungo |
| Pulsante | `link` | link |
| Stile del pulsante | `link_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Pulsanti colorati | `filtro` | scelta— Contratto, Tipologia, Stato dei lavori, Zona, Nessuno |
| Zona | `tendina_zona` | sì/no |
| Tipologia | `tendina_tipologia` | sì/no |
| Stato dei lavori | `tendina_stato_lavori` | sì/no |
| Contratto | `tendina_contratto` | sì/no |
| Stile | `stile` | scelta— Chiara, Colorata, Scura |
| Altezza | `altezza` | scelta— Bassa — 480 px, Media — 640 px, Alta — quasi tutto lo schermo |
| Larghezza | `larghezza` | scelta— Tutta la pagina, Come il contenuto |
| Raggruppa gli immobili vicini | `raggruppa` | sì/no |
| Colore 1 | `colore_1` | scelta— Predefinito |
| Colore 2 | `colore_2` | scelta— Predefinito |
| Colore 3 | `colore_3` | scelta— Predefinito |
| Colore 4 | `colore_4` | scelta— Predefinito |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Instagram (`starter-theme/instagram`)

Foto statiche dal profilo con link (nessun collegamento esterno).

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello | `occhiello` | testo |
| Titolo | `titolo` | testo |
| Nome account | `account` | testo |
| Pulsante (link al profilo) | `link` | link |
| Stile del pulsante | `link_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Foto | `foto` | galleria |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Intestazione pagina (`starter-theme/intestazione-pagina`)

Occhiello, titolo H1 e paragrafo in cima alla pagina, con briciole di pane.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello | `occhiello` | testo |
| Titolo (H1) | `titolo` | testo |
| Testo | `testo` | testo lungo |
| Posizione del testo | `posizione_testo` | scelta— Sotto il titolo, A destra del titolo |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Mappa (`starter-theme/mappa`)

Mappa Google a tutta larghezza con pulsante per le indicazioni.

| Campo | Nome | Tipo |
|---|---|---|
| Indirizzo | `indirizzo` | testo |
| Testo pulsante | `pulsante` | testo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Due riquadri (`starter-theme/missione-visione`)

Due (o più) riquadri affiancati su sfondo chiaro; il secondo evidenziato con il colore d'accento.

| Campo | Nome | Tipo |
|---|---|---|
| Riquadri | `voci` | ripetitore |
| ↳ Occhiello | `occhiello` | testo |
| ↳ Titolo | `titolo` | testo |
| ↳ Testo | `testo` | testo lungo |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Prodotti in evidenza (`starter-theme/prodotti-in-evidenza`)

Griglia di prodotti WooCommerce con la card del negozio.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello | `occhiello` | testo |
| Titolo | `titolo` | testo |
| Testo | `testo` | testo lungo |
| Pulsante | `link` | link |
| Stile del pulsante | `link_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Quali prodotti | `sorgente` | scelta— In evidenza (stellina nell'elenco prodotti), Più venduti, Più recenti, Di una categoria, Scelti a mano |
| Categoria | `categoria` | categorie |
| Prodotti | `prodotti` | contenuti scelti |
| Quanti | `numero` | numero |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Elenco progetti (`starter-theme/progetti`)

Griglia dei progetti del portfolio con le schede delle categorie: mettila in una pagina (es. Portfolio).

| Campo | Nome | Tipo |
|---|---|---|
| Visualizzazione | `visualizzazione` | scelta— Classica, Masonry, A blocchi, Sfalsata, Elenco, Slider, Carosello, Anteprima con video |
| A blocchi: schema | `blocchi_schema` | scelta— Classico: 2 orizzontali e 1 verticale, 2 affiancate e 1 grande, 1 grande e 2 affiancate |
| Slider: versione | `slider_versione` | pulsanti— Card sovrapposte, Schermo intero, Schermo intero orizzontale, Slider con pannello |
| Slider: altezza | `slider_altezza` | scelta— Schermo intero, 80% dello schermo, 60% dello schermo |
| Slider: posizione di riassunto e nome | `slider_posizione` | scelta— Al centro, In basso a sinistra, In basso al centro |
| Posizione di riassunto e nome | `slider_posizione_h` | scelta— In basso a sinistra, In basso al centro |
| Carosello: versione | `carosello_versione` | pulsanti— Classico, Animato (parallasse e inerzia), Scorre con la pagina (orizzontale) |
| Proporzione delle immagini | `hcar_proporzione` | scelta |
| Carosello: scorrimento automatico | `carosello_auto` | sì/no |
| Secondi per card | `carosello_durata` | numero |
| Colore dei pallini | `carosello_colore_nav` | scelta— Predefinito, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| A tutta la larghezza dello schermo | `griglia_full` | sì/no |
| Elenco: versione | `elenco_allineamento` | pulsanti— Nome al centro, Nome a sinistra, Immagine nel nome |
| Elenco: cosa mostrare a destra | `elenco_destra` | scelta— Riassunto, Anno di pubblicazione, Freccia, Niente |
| Elenco: copertina inclinata | `elenco_inclinata` | sì/no |
| Elenco: linee tra le righe | `elenco_linee` | sì/no |
| Elenco: a tutta la larghezza dello schermo | `elenco_full` | sì/no |
| Elenco: colore della riga al passaggio | `elenco_colore_sfondo` | scelta— Predefinito, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Elenco: colore del testo al passaggio | `elenco_colore_testo` | scelta— Predefinito, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Elenco: dimensione del nome | `elenco_titolo_dimensione` | scelta— {'display': 'Titolo grande (hero) — 56–104 px', 'title-1': 'Titolo 1 (H1) — 44–80 px', 'title-2': 'Titolo 2 (H2) — 36–56 px', 'title-3': 'Titolo 3 (H3) — 28–40 px', 'title-4': 'Titolo 4 (H4) — 24–32 px', 'title-5': 'Titolo 5 (H5) — 18–20 px', 'eyebrow': 'Titolo 6 / etichetta (H6) — 13 px'}, {'xx-large': 'XXL (frase in evidenza) — 32–52 px', 'x-large': 'XL (testo in evidenza) — 22–28 px', 'large': 'Grande (testo introduttivo) — 19–22 px', 'medium': 'Media (testo) — 17–18 px', 'small': 'Piccola — 15 px'} |
| Progetti per pagina | `per_pagina` | numero |
| Oltre 1920px | `colonne_xl` | scelta— Come desktop, 2, 3, 4, 5, 6, 7, 8 |
| Desktop | `colonne` | scelta— 2, 3, 4, 5 |
| Tablet | `colonne_tablet` | scelta— 1, 2, 3 |
| Mobile | `colonne_mobile` | scelta— 1, 2 |
| Proporzione delle immagini | `proporzione` | scelta— 16:9, 3:2, 4:3, 1:1, 4:5 (verticale), Verticale 3:4, Verticale 2:3, Verticale 9:16 |
| Proporzione dell'immagine grande | `proporzione_grande` | scelta— 16:9, 2:1, 21:9, 3:2 |
| Immagine: spazio sotto | `immagine_margine_sotto` | scelta |
| Quarto elemento a tutta larghezza | `quarto_elemento` | sì/no |
| Distanza orizzontale | `gap_orizzontale` | numero |
| Distanza verticale | `gap_verticale` | numero |
| Video al passaggio del mouse | `video_hover` | sì/no |
| Animazione logo | `animazione_logo` | sì/no |
| Logo colore sfondo | `logo_tinta` | sì/no |
| Ordine | `ordine_titoli` | scelta— Prima il riassunto, poi il cliente, Prima il cliente, poi il riassunto |
| Mostra il riassunto | `riassunto_mostra` | sì/no |
| Dimensione | `riassunto_dimensione` | scelta— {'display': 'Titolo grande (hero) — 56–104 px', 'title-1': 'Titolo 1 (H1) — 44–80 px', 'title-2': 'Titolo 2 (H2) — 36–56 px', 'title-3': 'Titolo 3 (H3) — 28–40 px', 'title-4': 'Titolo 4 (H4) — 24–32 px', 'title-5': 'Titolo 5 (H5) — 18–20 px', 'eyebrow': 'Titolo 6 / etichetta (H6) — 13 px'}, {'xx-large': 'XXL (frase in evidenza) — 32–52 px', 'x-large': 'XL (testo in evidenza) — 22–28 px', 'large': 'Grande (testo introduttivo) — 19–22 px', 'medium': 'Media (testo) — 17–18 px', 'small': 'Piccola — 15 px'} |
| Riassunto: spazio sotto | `riassunto_margine_sotto` | scelta |
| Posizione | `riassunto_posizione` | scelta— Sotto l'immagine, Sopra l'immagine |
| Colore | `riassunto_colore` | scelta— Predefinito, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Colore hover | `riassunto_colore_hover` | scelta— Nessuno, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Mostra il nome del cliente | `cliente_mostra` | sì/no |
| Dimensione | `cliente_dimensione` | scelta— {'display': 'Titolo grande (hero) — 56–104 px', 'title-1': 'Titolo 1 (H1) — 44–80 px', 'title-2': 'Titolo 2 (H2) — 36–56 px', 'title-3': 'Titolo 3 (H3) — 28–40 px', 'title-4': 'Titolo 4 (H4) — 24–32 px', 'title-5': 'Titolo 5 (H5) — 18–20 px', 'eyebrow': 'Titolo 6 / etichetta (H6) — 13 px'}, {'xx-large': 'XXL (frase in evidenza) — 32–52 px', 'x-large': 'XL (testo in evidenza) — 22–28 px', 'large': 'Grande (testo introduttivo) — 19–22 px', 'medium': 'Media (testo) — 17–18 px', 'small': 'Piccola — 15 px'} |
| Cliente: spazio sotto | `cliente_margine_sotto` | scelta |
| Posizione | `cliente_posizione` | scelta— Sotto l'immagine, Sopra l'immagine |
| Colore | `cliente_colore` | scelta— Predefinito, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Colore hover | `cliente_colore_hover` | scelta— Nessuno, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Categorie sulle card | `stile_categorie` | scelta— Testo con simbolo, Tab sotto l'immagine, Tab sopra l'immagine, Nessuna |
| Categorie sull'immagine | `stile_categorie_ov` | scelta— Tab, Testo, Nessuna |
| Tab sopra l'immagine | `forma_categorie` | scelta— Una tab per categoria, Un'unica tab con il simbolo tra le categorie |
| Tab piene o vuote | `riempimento_categorie` | scelta— Piene, Vuote (solo contorno) |
| Simbolo tra le categorie | `separatore_categorie` | scelta |
| Colore del simbolo | `colore_simbolo_categorie` | scelta— Predefinito, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Posizione rispetto al titolo | `posizione_categorie` | scelta— Dopo il titolo, Prima del titolo |
| Margine sopra | `margine_sopra_categorie` | scelta |
| Margine sotto | `margine_sotto_categorie` | scelta |
| Categorie in maiuscolo | `maiuscole_categorie` | sì/no |
| Colore delle categorie | `colore_categorie` | scelta— — Non impostato —, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Visualizza filtri | `schede` | sì/no |
| Stile dei filtri | `filtri_stile` | scelta— Classica, Testo grande, Pillole, Frase |
| Testo prima dei filtri | `filtri_frase` | testo |
| Colore | `filtri_colore` | scelta— Predefinito, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Hover | `filtri_colore_hover` | scelta— Predefinito, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Attivo | `filtri_colore_attivo` | scelta— Predefinito, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Quando scegli una categoria | `filtri_modo` | scelta— Stessa pagina, senza ricaricare, Nuova pagina (ricarica) |
| Numero di progetti nelle schede | `conteggi` | sì/no |
| Mostra solo queste categorie | `solo_categorie` | categorie |
| Passaggio dall'elenco al progetto | `transizione` | scelta— Nessuna animazione, La copertina si ingrandisce a tutto schermo, Caricamento con dissolvenza, Tendina dal basso |
| Scritta | `transizione_testo` | testo |
| Percentuale da 0 a 100% | `transizione_contatore` | sì/no |
| Sfondo | `transizione_sfondo` | scelta— Predefinito, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Testo | `transizione_colore_testo` | scelta— Predefinito, Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Progetto — crediti (`starter-theme/progetto-crediti`)

Elenco di ruoli e nomi dei collaboratori di un progetto.

| Campo | Nome | Tipo |
|---|---|---|
| Titolo | `titolo` | testo |
| Crediti | `voci` | ripetitore |
| ↳ Ruolo | `voci_ruolo` | testo |
| ↳ Nome | `voci_nome` | testo |
| ↳ Link | `voci_link` | url |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Progetto — media (`starter-theme/progetto-media`)

Immagini e video di una scheda progetto in 1, 2 o 3 colonne: per ogni elemento si sceglie se è un'immagine o un video.

| Campo | Nome | Tipo |
|---|---|---|
| Colonne | `colonne` | scelta— 1 colonna (a tutta larghezza), 2 colonne, 3 colonne |
| Proporzione | `proporzione` | scelta— Originale, 16:9, 4:3, 1:1, 4:5, 3:4 |
| Immagini e video | `elementi` | ripetitore |
| ↳ Tipo | `elementi_tipo` | pulsanti— Immagine, Video |
| ↳ Immagine | `elementi_immagine` | foto |
| ↳ Video | `elementi_video` | file |
| ↳ Copertina del video | `elementi_copertina` | foto |
| ↳ Didascalia | `elementi_didascalia` | testo |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Progetto — testata (`starter-theme/progetto-testata`)

Anteprima in sola lettura di copertina, titolo e dati del progetto, presa dai dettagli del progetto. Non si stampa nel sito: la scheda mostra già la testata.

| Campo | Nome | Tipo |
|---|---|---|

## Progetto — testo (`starter-theme/progetto-testo`)

Blocco di testo di una scheda progetto: occhiello (es. Contesto), titolo e paragrafi.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello | `occhiello` | testo |
| Titolo | `titolo` | testo |
| Testo | `testo` | testo lungo |
| Disposizione | `disposizione` | scelta— Etichetta a sinistra, testo a destra, Tutto in una colonna |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Recensioni (`starter-theme/recensioni`)

Carosello di recensioni con 5 stelle, scorrevole con le frecce.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello | `occhiello` | testo |
| Titolo | `titolo` | testo |
| Link "Vedi tutte" (facoltativo) | `link` | link |
| Recensioni | `voci` | ripetitore |
| ↳ Nome | `nome` | testo |
| ↳ Testo | `testo` | testo lungo |
| ↳ Data (facoltativa) | `data` | testo |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Sezione affiancata (`starter-theme/sezione-affiancata`)

Foto (1 o 2) accanto a un testo scritto con i blocchi di Gutenberg (titolo, paragrafi, pulsanti).

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello | `occhiello` | testo |
| Foto principale | `foto` | foto |
| Seconda foto (facoltativa) | `foto_2` | foto |
| Formato foto | `formato` | scelta— Verticale 2:3, Quadrata, Originale, con ombra (es. copertina di un libro) |
| Lato della foto | `lato` | pulsanti— Sinistra, Destra |
| Sfondo | `sfondo` | pulsanti— Nessuno, Riquadro chiaro |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Sezione voci (`starter-theme/sezione-voci`)

Titolo e un elenco di voci: numerato, a card, a icone o a passi.

| Campo | Nome | Tipo |
|---|---|---|
| Layout | `layout` | scelta— Elenco numerato, Card classiche con testo, Card strette con icona, Card numerate |
| Sfondo (solo per le card) | `sfondo` | scelta— Colore d'accento, Riquadro chiaro |
| Livello titolo | `livello` | scelta— H2, H1 |
| Occhiello | `occhiello` | testo |
| Titolo | `titolo` | testo |
| Testo introduttivo (solo per l'elenco numerato) | `testo` | testo lungo |
| Link (facoltativo) | `link` | link |
| Stile del pulsante | `link_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Voci | `voci` | ripetitore |
| ↳ Titolo | `titolo` | testo |
| ↳ Testo | `testo` | testo lungo |
| ↳ Icona (solo per le card strette con icona) | `icona` | icona |
| ↳ Link (solo per le card) | `link` | link |
| CTA finale — testo (solo per le card classiche) | `cta_testo` | testo |
| CTA finale — link | `cta_link` | link |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Slider (`starter-theme/slider`)

Slider singolo o carosello di immagini: quante vedere per dispositivo, anteprima delle vicine, distanza, frecce, paginazione e autoplay.

| Campo | Nome | Tipo |
|---|---|---|
| Tipo | `modalita` | pulsanti— Slider singolo, Carosello |
| Larghezza | `larghezza` | pulsanti— Nella misura del sito, A tutto schermo |
| Immagini visibili su desktop | `colonne_desktop` | scelta— 1, 2, 3, 4, 5, 6 |
| Su tablet (fino a 1100px) | `colonne_tablet` | scelta— 1, 2, 3, 4 |
| Su mobile (fino a 640px) | `colonne_mobile` | scelta— 1, 2 |
| Distanza tra le immagini (px) | `gap` | numero |
| Proporzione delle immagini | `proporzione` | scelta— 16:9, 3:2, 4:3, 1:1, 4:5 (verticale), 21:9 (panoramica), Originale (ognuna la sua) |
| Fai intravedere le immagini vicine | `anteprima` | sì/no |
| Quanto si vede (px) | `anteprima_px` | numero |
| Frecce | `frecce` | scelta— Sull'immagine, ai lati, Sopra lo slider, Sotto lo slider, Nessuna |
| Stile delle frecce | `frecce_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Paginazione | `paginazione` | scelta— Puntini, Contatore (1 / 5), Barra di avanzamento, Nessuna |
| Scorrimento automatico | `autoplay` | sì/no |
| Secondi per slide | `autoplay_secondi` | numero |
| Ricomincia dall'inizio | `ricomincia` | sì/no |
| Mostra le didascalie | `didascalie` | sì/no |
| Angoli delle immagini | `angoli` | pulsanti— Come "Bordi del sito", Squadrati |
| Immagini | `slide` | galleria |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Striscia valori (`starter-theme/striscia-valori`)

Riga di voci con icona e titolo (es. garanzia, spedizione, assistenza).

| Campo | Nome | Tipo |
|---|---|---|
| Voci | `voci` | ripetitore |
| ↳ Icona | `icona` | icona |
| ↳ Titolo | `titolo` | testo |
| Larghezza | `larghezza` | pulsanti— Normale (voci nel contenuto, bordi a tutta larghezza), Full width (tutto a tutta larghezza) |
| Colonne su desktop | `colonne` | scelta— 2, 3, 4, 5, 6 |
| Colonne su tablet | `colonne_tablet` | scelta— 1, 2, 3, 4 |
| Colonne su mobile | `colonne_mobile` | scelta— 1, 2 |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Team (`starter-theme/team`)

Griglia delle persone del team: foto quadrata, nome, ruolo e breve bio.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello (titolo SEO, H2) | `occhiello` | testo |
| Titolo grande (H3) | `titolo` | testo |
| Testo introduttivo | `testo` | testo lungo |
| Persone | `voci` | ripetitore |
| ↳ Foto | `voci_foto` | foto |
| ↳ Nome e cognome | `voci_nome` | testo |
| ↳ Ruolo | `voci_ruolo` | testo |
| ↳ Breve bio | `voci_bio` | testo lungo |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Testo affiancato (`starter-theme/testo-affiancato`)

Testo e fino a 2 foto composte, affiancati.

| Campo | Nome | Tipo |
|---|---|---|
| Lato della foto | `lato_media` | scelta— Sinistra, Destra |
| Sfondo | `sfondo` | scelta— Nessuno, Riquadro chiaro |
| Livello titolo | `livello` | scelta— H2, H1 |
| Occhiello | `occhiello` | testo |
| Titolo | `titolo` | testo |
| Testo | `testo` | testo lungo |
| Checklist | `checklist` | ripetitore |
| ↳ Voce | `voce` | testo |
| Citazione (facoltativa) | `citazione` | testo |
| Link | `link` | link |
| Stile del pulsante | `link_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Foto principale | `immagine` | foto |
| Seconda foto (facoltativa) | `immagine_2` | foto |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |

## Ultimi articoli (`starter-theme/ultimi-articoli`)

Gli articoli più recenti (anche di una sola categoria) con la card del blog.

| Campo | Nome | Tipo |
|---|---|---|
| Occhiello | `occhiello` | testo |
| Titolo | `titolo` | testo |
| Testo | `testo` | testo lungo |
| Pulsante | `link` | link |
| Stile del pulsante | `link_stile` | scelta— Predefinito del blocco, Pieno 1, Contorno 1, Pieno 2, Contorno 2 |
| Categoria | `categoria` | categorie |
| Quanti | `numero` | numero |
| Sfondo della sezione | `sfondo_sezione` | scelta— Nessuno, Chiaro (grigio leggero), Background, Testo, Primario, Secondario, Accento, Secondario Accenteo |
| Classi CSS personalizzate | `classi_custom` | testo |
