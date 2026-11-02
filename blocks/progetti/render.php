<?php
/**
 * Blocco "Elenco progetti": griglia dei progetti del Portfolio con schede per categoria e paginazione.
 * Si mette in una pagina normale (es. "Portfolio"): titolo, testi e altri blocchi sono liberi. Filtro e pagine usano
 * ?categoria=slug e ?pagina=N sulla stessa pagina, quindi funzionano senza JavaScript.
 *
 * @package Starter_Theme
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! post_type_exists( 'portfolio' ) ) {
	starter_block_placeholder( ! empty( $is_preview ), __( 'Elenco progetti: il Portfolio è spento (Opzioni → Portfolio).', 'slug-theme' ) );
	return;
}

// Interruttori: se il campo non è mai stato salvato valgono "acceso".
$starter_flag = static function ( $name ) {
	$value = starter_bf( $name );

	return null === $value || '' === $value ? true : (bool) $value;
};

// Visualizzazione e griglia (scheda Layout). I blocchi salvati prima valgono "classica", 3 colonne, 20px.
$starter_layout = in_array( (string) starter_bf( 'visualizzazione' ), array( 'classica', 'masonry', 'blocchi', 'sfalsata', 'elenco', 'slider', 'carosello', 'vetrina' ), true ) ? (string) starter_bf( 'visualizzazione' ) : 'classica';
$starter_px     = static function ( $name, $max = 120 ) {
	$value = starter_bf( $name );

	return null === $value || '' === $value ? 20 : max( 0, min( $max, (int) $value ) );
};
$starter_grid   = array(
	'cols'     => in_array( (string) starter_bf( 'colonne' ), array( '2', '3', '4', '5' ), true ) ? (int) starter_bf( 'colonne' ) : 3,
	'cols_t'   => in_array( (string) starter_bf( 'colonne_tablet' ), array( '1', '2', '3' ), true ) ? (int) starter_bf( 'colonne_tablet' ) : 2,
	'cols_m'   => in_array( (string) starter_bf( 'colonne_mobile' ), array( '1', '2' ), true ) ? (int) starter_bf( 'colonne_mobile' ) : 1,
	'gap_x'    => $starter_px( 'gap_orizzontale' ),
	'gap_y'    => $starter_px( 'gap_verticale', 200 ),
	'ratio'    => in_array( (string) starter_bf( 'proporzione' ), array( '16-9', '3-2', '4-3', '1-1', '4-5', '3-4', '2-3', '9-16' ), true ) ? (string) starter_bf( 'proporzione' ) : '4-3',
	'fourth'   => (bool) starter_bf( 'quarto_elemento' ),
	'full'     => (bool) starter_bf( 'griglia_full' ),
	'schema'   => in_array( (string) starter_bf( 'blocchi_schema' ), array( 'due_una', 'una_due' ), true ) ? (string) starter_bf( 'blocchi_schema' ) : 'classico',
	'ratio_wide' => in_array( (string) starter_bf( 'proporzione_grande' ), array( '16-9', '2-1', '21-9', '3-2' ), true ) ? (string) starter_bf( 'proporzione_grande' ) : '16-9',
	'car_fx'   => 'animato' === (string) starter_bf( 'carosello_versione' ),
	'car_full' => false,
	'car_page' => 'pagina' === (string) starter_bf( 'carosello_versione' ),
	'slider_v' => in_array( (string) starter_bf( 'slider_versione' ), array( 'schermo', 'orizzontale', 'pannello' ), true ) ? (string) starter_bf( 'slider_versione' ) : 'sovrapposto',
	'slider_pos' => 'orizzontale' === (string) starter_bf( 'slider_versione' )
		// Schermo intero orizzontale: solo in basso a sinistra (automatica) o in basso al centro
		? ( 'basso_centro' === (string) starter_bf( 'slider_posizione_h' ) || ( '' === (string) starter_bf( 'slider_posizione_h' ) && 'basso_centro' === (string) starter_bf( 'slider_posizione' ) ) ? 'basso_centro' : 'basso_sinistra' )
		: ( in_array( (string) starter_bf( 'slider_posizione' ), array( 'basso_sinistra', 'basso_centro' ), true ) ? (string) starter_bf( 'slider_posizione' ) : 'centro' ),
	'slider_h' => in_array( (string) starter_bf( 'slider_altezza' ), array( '80', '60' ), true ) ? (int) starter_bf( 'slider_altezza' ) : 100,
	'auto'     => $starter_flag( 'carosello_auto' ) ? max( 2, min( 15, (int) starter_bf( 'carosello_durata' ) ?: 4 ) ) : 0, // secondi per card (0 = niente scorrimento automatico)
	'nav_c'    => starter_resolve_named_color( (string) starter_bf( 'carosello_colore_nav' ) ),
	'cols_xl'  => ( (bool) starter_bf( 'griglia_full' ) || in_array( $starter_layout, array( 'carosello', 'vetrina' ), true ) ) && in_array( (string) starter_bf( 'colonne_xl' ), array( '2', '3', '4', '5', '6', '7', '8' ), true ) ? (int) starter_bf( 'colonne_xl' ) : 0,
);
// Elenco (visualizzazione "Elenco"): versione, dato a destra, colori della linea al passaggio, titolo.
$starter_row_bg  = starter_resolve_named_color( (string) starter_bf( 'elenco_colore_sfondo' ) );
$starter_row_fg  = starter_resolve_named_color( (string) starter_bf( 'elenco_colore_testo' ) );
$starter_row_fg  = $starter_row_fg ? $starter_row_fg : ( $starter_row_bg ? ( starter_color_is_dark( $starter_row_bg ) ? '#ffffff' : '#111111' ) : '#ffffff' );
$starter_row     = array(
	'align'      => in_array( (string) starter_bf( 'elenco_allineamento' ), array( 'sinistra', 'inline' ), true ) ? (string) starter_bf( 'elenco_allineamento' ) : 'centro',
	'right'      => (string) starter_bf( 'elenco_destra' ) ?: 'riassunto',
	'lines'      => null === starter_bf( 'elenco_linee' ) ? true : (bool) starter_bf( 'elenco_linee' ),
	'tilt'       => null === starter_bf( 'elenco_inclinata' ) ? true : (bool) starter_bf( 'elenco_inclinata' ),
	'full'       => null === starter_bf( 'elenco_full' ) ? true : (bool) starter_bf( 'elenco_full' ),
	'bg'         => $starter_row_bg,
	'fg'         => $starter_row_fg,
	'title_tag'  => (string) starter_bf( 'elenco_titolo_tag' ) ?: 'h2',
	'title_size' => (string) starter_bf( 'elenco_titolo_dimensione' ) ?: 'title-2',
);
$starter_grid['row'] = $starter_row;

// Carosello che scorre con la pagina: proporzione propria; "full" = card alte quanto lo schermo (la larghezza resta quella delle colonne scelte, l'immagine si ritaglia).
if ( $starter_grid['car_page'] ) {
	$starter_hr                  = (string) starter_bf( 'hcar_proporzione' );
	$starter_grid['car_full']    = 'full' === $starter_hr;
	$starter_grid['ratio']       = in_array( $starter_hr, array( '16-9', '3-2', '4-3', '1-1', '4-5', '3-4', '2-3', '9-16' ), true ) ? $starter_hr : '4-3';
}

$starter_per_page = max( 1, min( 60, (int) starter_bf( 'per_pagina' ) ?: 12 ) );
$starter_tabs_on  = $starter_flag( 'schede' );
$starter_counts   = $starter_flag( 'conteggi' );
$starter_filter_style = in_array( (string) starter_bf( 'filtri_stile' ), array( 'linea', 'testo', 'pillole', 'frase' ), true ) ? (string) starter_bf( 'filtri_stile' ) : 'linea';
$starter_filter_text  = null === starter_bf( 'filtri_frase' ) ? __( 'Realizziamo progetti di', 'slug-theme' ) : (string) starter_bf( 'filtri_frase' );
$starter_same_page = 'nuova' !== starter_bf( 'filtri_modo' ); // Predefinito: filtri e pagine senza ricaricare (JS/scripts.js, initProjectFilters); i link restano normali e funzionano anche senza JavaScript.

// Opzioni delle card (categorie, riassunto e cliente, video, animazione logo, colori): le legge starter_portfolio_card_config(), la stessa funzione degli "Altri progetti".
$starter_card           = starter_portfolio_card_config( 'starter_bf' );
$starter_cat_style      = $starter_card['cats'];
$starter_cat_opts       = $starter_card['cats_opts'];
$starter_title_opts     = $starter_card['titles'];
$starter_video_hover    = $starter_card['video'];
$starter_reveal         = $starter_card['reveal'];
$starter_cat_style_attr = $starter_card['style'];

// Slider e anteprima con video: le categorie sono sempre sopra l'immagine, quindi il campo è "Tab / Testo / Nessuna". Se non è mai stato scelto si ricava dal vecchio campo.
if ( in_array( $starter_layout, array( 'slider', 'vetrina' ), true ) ) {
	$starter_cat_ov = (string) starter_bf( 'stile_categorie_ov' );

	if ( ! in_array( $starter_cat_ov, array( 'tab', 'testo', 'nessuna' ), true ) ) {
		$starter_cat_ov = in_array( $starter_cat_style, array( 'tab_sopra', 'tab_sotto' ), true ) ? 'tab' : ( 'nessuna' === $starter_cat_style ? 'nessuna' : 'testo' );
	}

	$starter_cat_style = 'tab' === $starter_cat_ov ? 'tab_sopra' : ( 'nessuna' === $starter_cat_ov ? 'nessuna' : 'testo' );
}

// Un valore uguale al predefinito generico del campo (anche se l'editor lo ha salvato) conta come "non scelto": slider e anteprima con video hanno i loro predefiniti, così lo stesso blocco
// ha la stessa formattazione in qualsiasi pagina (anche già salvata) e non cambia a seconda di come è stato inserito.
$starter_chosen = static function ( $name, $generic ) {
	$value = (string) starter_bf( $name );

	return '' !== $value && $generic !== $value ? $value : '';
};

// Slider: il nome del cliente è sempre fisso (niente animazione logo) e sta sotto il riassunto, tutto al centro della slide.
if ( 'slider' === $starter_layout ) {
	$starter_reveal                  = array();
	$starter_title_opts['cli_show']  = $starter_flag( 'cliente_mostra' );
	$starter_title_opts['order']     = 'riassunto';
	$starter_title_opts['sum_pos']   = 'sotto';
	$starter_title_opts['cli_pos']   = 'sotto';
	$starter_title_opts['sum_mb']    = '';
	$starter_title_opts['cli_mb']    = '';

	// Nome del cliente: la misura è quella scelta nel blocco (scheda Titolo); se non è mai stata scelta nello slider vale il titolo grande del tema ("display")
	if ( 'pannello' !== $starter_grid['slider_v'] ) {
		$starter_title_opts['cli_size'] = $starter_chosen( 'cliente_dimensione', 'small' ) ?: 'display';
	}

	// Slider con pannello: nome e riassunto in piccolo (misure del tema "small" se non scelte nel blocco)
	if ( 'pannello' === $starter_grid['slider_v'] ) {
		$starter_title_opts['cli_size'] = $starter_chosen( 'cliente_dimensione', 'small' ) ?: 'small';
		$starter_title_opts['sum_size'] = $starter_chosen( 'riassunto_dimensione', 'title-5' ) ?: 'small';
	}
}

// Anteprima con video: titolo in uno span e riassunto in un H3 se nel blocco non si è mai scelto il tag; proporzione verticale 2:3 se non scelta.
if ( 'vetrina' === $starter_layout ) {
	$starter_title_opts['cli_tag'] = $starter_chosen( 'cliente_tag', 'p' ) ?: 'span';
	$starter_title_opts['sum_tag'] = $starter_chosen( 'riassunto_tag', 'h2' ) ?: 'h3';
	$starter_title_opts['cli_col'] = (string) starter_bf( 'cliente_colore' );
	$starter_title_opts['sum_col'] = (string) starter_bf( 'riassunto_colore' );
	$starter_title_opts['sum_size'] = $starter_chosen( 'riassunto_dimensione', 'title-5' ) ?: 'small';
	$starter_title_opts['cli_size'] = $starter_chosen( 'cliente_dimensione', 'small' ) ?: 'title-5';

	if ( ! starter_bf( 'proporzione' ) ) {
		$starter_grid['ratio'] = '2-3';
	}
}

// Slider e carosello animato: GSAP e lo script del movimento solo in queste pagine (non nell'anteprima dell'editor).
if ( ( 'slider' === $starter_layout || ( 'carosello' === $starter_layout && ( $starter_grid['car_fx'] || $starter_grid['car_page'] ) ) ) && empty( $is_preview ) && function_exists( 'starter_portfolio_motion_assets' ) ) {
	starter_portfolio_motion_assets();
}

// Slider e caroselli: niente filtri (mostrano tutti i progetti scelti, senza pagine).
$starter_tabs_on = $starter_tabs_on && ! in_array( $starter_layout, array( 'slider', 'carosello' ), true );

// Colori dei filtri (scheda Filtri): normale, hover, attivo. Per le pillole è lo sfondo e il testo si sceglie da solo (chiaro o scuro).
$starter_flt_vars = '';

foreach ( array( 'filtri_colore' => array( 'c', 'ct' ), 'filtri_colore_hover' => array( 'ch', 'cht' ), 'filtri_colore_attivo' => array( 'ca', 'cat' ) ) as $starter_flt_name => $starter_flt_keys ) {
	$starter_flt_hex = starter_resolve_named_color( (string) starter_bf( $starter_flt_name ) );

	if ( $starter_flt_hex ) {
		$starter_flt_vars .= '--flt-' . $starter_flt_keys[0] . ':' . $starter_flt_hex . ';--flt-' . $starter_flt_keys[1] . ':' . ( starter_color_is_dark( $starter_flt_hex ) ? '#fff' : '#111' ) . ';';
	}
}
$starter_only     = array_values( array_filter( array_map( 'intval', (array) starter_bf( 'solo_categorie' ) ) ) );

$starter_term_args = array(
	'taxonomy'   => 'portfolio_category',
	'hide_empty' => true,
);

if ( $starter_only ) {
	$starter_term_args['include'] = $starter_only;
}

$starter_terms = get_terms( $starter_term_args );
$starter_terms = is_wp_error( $starter_terms ) ? array() : $starter_terms;

// phpcs:disable WordPress.Security.NonceVerification.Recommended -- filtro e pagina in sola lettura dell'URL.
$starter_slug  = isset( $_GET['categoria'] ) ? sanitize_title( wp_unslash( $_GET['categoria'] ) ) : '';
$starter_paged = isset( $_GET['pagina'] ) ? max( 1, (int) $_GET['pagina'] ) : 1;
// phpcs:enable

if ( ! in_array( $starter_slug, wp_list_pluck( $starter_terms, 'slug' ), true ) ) {
	$starter_slug = '';
}

$starter_base = ! empty( $is_preview ) ? '#' : (string) get_permalink( get_queried_object_id() );
$starter_base = $starter_base ? $starter_base : home_url( '/' );

$starter_tax = array();

if ( $starter_slug ) {
	$starter_tax[] = array(
		'taxonomy' => 'portfolio_category',
		'field'    => 'slug',
		'terms'    => $starter_slug,
	);
} elseif ( $starter_only ) {
	$starter_tax[] = array(
		'taxonomy' => 'portfolio_category',
		'terms'    => $starter_only,
	);
}

$starter_query = new WP_Query(
	array(
		'post_type'           => 'portfolio',
		'post_status'         => 'publish',
		'posts_per_page'      => $starter_per_page,
		'paged'               => $starter_paged,
		'ignore_sticky_posts' => true,
		'tax_query'           => $starter_tax, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
	)
);

$starter_total = $starter_slug ? ( new WP_Query(
	array(
		'post_type'      => 'portfolio',
		'post_status'    => 'publish',
		'posts_per_page' => 1,
		'fields'         => 'ids',
		'tax_query'      => $starter_only ? array( array( 'taxonomy' => 'portfolio_category', 'terms' => $starter_only ) ) : array(), // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
	)
) )->found_posts : $starter_query->found_posts;

$starter_wrapper = get_block_wrapper_attributes( array(
	'class'            => 'alignfull content-block project-list',
	'data-filter-mode' => $starter_same_page ? 'stessa' : 'nuova',
	'style' => $starter_cat_style_attr . $starter_flt_vars,
) );
?>
<section <?php echo $starter_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="block-wrap">

		<?php
		if ( $starter_tabs_on && count( $starter_terms ) >= 2 ) {
			starter_portfolio_tabs( $starter_terms, $starter_base, $starter_slug, $starter_total, $starter_counts, $starter_filter_style, $starter_filter_text );
		}
		?>

		<?php if ( $starter_query->have_posts() ) : ?>

			<?php
			$starter_cards  = array();

			while ( $starter_query->have_posts() ) :
				$starter_query->the_post();
				ob_start();
				get_template_part(
					'elenco' === $starter_layout ? 'template-parts/portfolio/row' : ( 'vetrina' === $starter_layout ? 'template-parts/portfolio/showcase' : ( 'slider' === $starter_layout ? ( 'pannello' === $starter_grid['slider_v'] ? 'template-parts/portfolio/panel' : 'template-parts/portfolio/slide' ) : 'template-parts/portfolio/card' ) ),
					null,
					array(
						'row'       => $starter_row,
						'cats'      => $starter_cat_style,
						'cats_opts' => $starter_cat_opts,
						'titles'    => $starter_title_opts,
						'video'     => $starter_video_hover,
						'reveal'    => $starter_reveal,
						'img_mb'    => $starter_card['img_mb'],
					)
				);
				$starter_cards[] = ob_get_clean();
			endwhile;

			wp_reset_postdata();

			echo starter_portfolio_grid_html( $starter_cards, $starter_layout, $starter_grid ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- HTML delle card già scappato nel template.
			?>

			<?php
			if ( $starter_query->max_num_pages > 1 && ! in_array( $starter_layout, array( 'slider', 'carosello' ), true ) ) {
				$starter_page_base = $starter_slug ? add_query_arg( 'categoria', $starter_slug, $starter_base ) : $starter_base;
				$starter_links     = paginate_links(
					array(
						'base'      => $starter_page_base . ( false !== strpos( $starter_page_base, '?' ) ? '&' : '?' ) . 'pagina=%#%',
						'format'    => '',
						'current'   => $starter_paged,
						'total'     => $starter_query->max_num_pages,
						'mid_size'  => 2,
						'prev_text' => __( '← Precedenti', 'slug-theme' ),
						'next_text' => __( 'Successivi →', 'slug-theme' ),
					)
				);

				if ( $starter_links ) {
					echo '<nav class="navigation pagination" aria-label="' . esc_attr__( 'Paginazione', 'slug-theme' ) . '"><div class="nav-links">' . $starter_links . '</div></nav>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				}
			}
			?>

		<?php else : ?>

			<p class="txt"><?php esc_html_e( 'Nessun progetto da mostrare.', 'slug-theme' ); ?></p>

		<?php endif; ?>

	</div>
</section>
