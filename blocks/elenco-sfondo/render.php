<?php
/**
 * Blocco "Elenco con sfondo": nomi grandi uno sotto l'altro; la voce attiva cambia lo sfondo con la sua copertina o il suo video.
 * Con il mouse la voce si attiva al passaggio, con la tastiera al focus, su telefono e tablet quando arriva a metà schermo.
 *
 * Nella pagina c'è solo lo sfondo iniziale: copertine e video stanno in <template>, che il browser non scarica finché JS/bg-list.js non le usa.
 *
 * @package Starter_Blocks_POC
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Plugin aggiornato prima del tema: mancano le funzioni e gli stili del blocco.
if ( ! function_exists( 'starter_bg_list_assets' ) ) {
	starter_block_placeholder( ! empty( $is_preview ), __( 'Elenco con sfondo: serve Orub Starter Theme 1.0.22 o successivo.', 'slug-theme' ) );
	return;
}

$starter_type = (string) starter_bf( 'tipo' );

if ( '' === $starter_type ) {
	starter_block_placeholder( ! empty( $is_preview ), __( 'Elenco con sfondo: scegli cosa mostrare (matita nella barra del blocco).', 'slug-theme' ) );
	return;
}

// Valore scelto tra quelli ammessi, altrimenti il predefinito.
$starter_pick = static function ( $name, $allowed, $default ) {
	$value = (string) starter_bf( $name );

	return in_array( $value, $allowed, true ) ? $value : $default;
};

$starter_is_imm = 'immobile' === $starter_type;
$starter_items  = starter_bg_list_items(
	array(
		'type'     => $starter_type,
		'mode'     => $starter_pick( 'quali', array( 'categoria', 'mano' ), 'ultimi' ),
		'terms'    => (array) starter_bf( 'categorie' ),
		'ids'      => (array) starter_bf( 'voci' ),
		'number'   => (int) starter_bf( 'numero' ) ? (int) starter_bf( 'numero' ) : 8,
		'order'    => (string) starter_bf( 'ordine' ),
		'label'    => $starter_is_imm ? $starter_pick( 'etichetta_immobile', array( 'contratto', 'zona', 'prezzo' ), '' ) : $starter_pick( 'etichetta', array( 'categoria' ), '' ),
		'subtitle' => starter_bool_field( starter_bf( 'sottotitolo_mostra' ) ),
		'fallback' => (int) starter_bf( 'immagine_riserva' ),
	)
);

if ( ! $starter_items ) {
	starter_block_placeholder( ! empty( $is_preview ), __( 'Elenco con sfondo: nessun contenuto da mostrare con queste scelte.', 'slug-theme' ) );
	return;
}

$starter_tag      = starter_pick_tag( starter_bf( 'titolo_tag' ), 'h2' );
$starter_size     = starter_font_size_class( (string) starter_bf( 'titolo_dimensione' ) ?: 'title-1' );
$starter_sub_tag  = starter_pick_tag( starter_bf( 'sottotitolo_tag' ), 'p' );
$starter_sub_size = starter_font_size_class( (string) starter_bf( 'sottotitolo_dimensione' ) ?: 'large' );
$starter_align    = $starter_pick( 'allineamento', array( 'centro' ), 'sinistra' );
$starter_classes  = array(
	'alignfull',
	'bg-list',
	'bg-list--' . $starter_align,
	'bg-list--fx-' . $starter_pick( 'animazione', array( 'tendina', 'segui' ), 'dissolvenza' ),
	'bg-list--h-' . $starter_pick( 'altezza', array( '80', 'auto' ), '100' ),
);

if ( 'sinistra' === $starter_align && starter_bool_field( starter_bf( 'lineetta' ) ) ) {
	$starter_classes[] = 'bg-list--dash';
}

if ( 'hover' === starter_bf( 'etichetta_mostra' ) ) {
	$starter_classes[] = 'bg-list--label-hover';
}

if ( starter_bf( 'maiuscolo' ) ) {
	$starter_classes[] = 'bg-list--upper';
}

$starter_style = '--bg-list-veil:' . (int) $starter_pick( 'velo', array( '55', '75' ), '65' ) / 100 . ';';

foreach ( array( 'titolo_colore' => '--bg-list-color', 'titolo_colore_hover' => '--bg-list-active' ) as $starter_name => $starter_var ) {
	$starter_hex    = starter_resolve_named_color( (string) starter_bf( $starter_name ) );
	$starter_style .= $starter_hex ? $starter_var . ':' . $starter_hex . ';' : '';
}

// Sfondo iniziale (nessuna voce accesa): un'immagine, sotto il velo, oppure un colore pieno, senza velo e con il testo chiaro o scuro secondo il colore.
$starter_start_id  = 'immagine' === starter_bf( 'sfondo_iniziale' ) ? (int) starter_bf( 'sfondo_iniziale_immagine' ) : 0;
$starter_start_hex = $starter_start_id ? '' : starter_resolve_named_color( (string) starter_bf( 'sfondo_iniziale_colore' ) );

if ( ! $starter_start_id ) {
	$starter_classes[] = 'bg-list--start-color';
	$starter_style    .= $starter_start_hex ? '--bg-list-start:' . $starter_start_hex . ';' : '';
	$starter_style    .= $starter_start_hex && ! starter_color_is_dark( $starter_start_hex ) ? '--bg-list-start-text:#111;' : '';
}

// Blocco in cima alla pagina: la prima immagine si carica subito (altrimenti solo quando sta per comparire) e la pagina ha comunque il suo H1.
static $starter_h1_done = false;
$starter_first          = empty( $is_preview ) && ! $starter_h1_done && starter_page_starts_with_bg_list();
$starter_h1             = $starter_first && 'h1' !== $starter_tag ? get_the_title( get_queried_object_id() ) : '';
$starter_h1_done        = true;

if ( empty( $is_preview ) && function_exists( 'starter_bg_list_assets' ) ) {
	starter_bg_list_assets();
}

$starter_wrapper = get_block_wrapper_attributes( array( 'class' => implode( ' ', $starter_classes ), 'style' => $starter_style, 'data-bg-list' => '' ) );
$starter_link    = starter_bf( 'link' );
?>
<section <?php echo $starter_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php if ( $starter_h1 ) : ?>
		<h1 class="screen-reader-text"><?php echo esc_html( $starter_h1 ); ?></h1>
	<?php endif; ?>

	<div class="bg-list__media" aria-hidden="true">
		<div class="bg-list__stage">
			<div class="bg-list__layers">
				<div class="bg-list__layer is-on">
					<?php
					// Primo livello: lo sfondo iniziale. Poi uno per voce, nello stesso ordine dell'elenco.
					echo $starter_start_id ? wp_get_attachment_image( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
						$starter_start_id,
						'starter-hero',
						false,
						array(
							'alt'           => '',
							'sizes'         => '100vw',
							'loading'       => $starter_first ? 'eager' : 'lazy',
							'fetchpriority' => $starter_first ? 'high' : 'auto',
						)
					) : '';
					?>
				</div>
				<?php
				foreach ( $starter_items as $starter_item ) :
					// "eager": dentro <template> si scarica solo quando JS la usa.
					$starter_image = $starter_item['image'] ? wp_get_attachment_image( $starter_item['image'], 'starter-hero', false, array( 'alt' => '', 'sizes' => '100vw', 'decoding' => 'async', 'loading' => 'eager', 'fetchpriority' => 'auto' ) ) : '';
					$starter_video = $starter_item['video'] ? '<video muted loop playsinline disablepictureinpicture preload="none" tabindex="-1">' . starter_video_sources( $starter_item['video'] ) . '</video>' : '';
					?>
					<div class="bg-list__layer"><template><?php echo $starter_image . $starter_video; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- starter_video_sources() scappa gli URL. ?></template></div>
				<?php endforeach; ?>
			</div>
			<span class="bg-list__veil"></span>
		</div>
	</div>

	<div class="bg-list__body">
		<div class="block-wrap">
			<ul class="bg-list__items" role="list">
				<?php foreach ( $starter_items as $starter_i => $starter_item ) : ?>
					<li class="bg-list__item<?php echo $starter_i || empty( $is_preview ) ? '' : ' is-active'; // Sul sito nessuna voce è accesa in partenza; nell'editor la prima, per vedere lineetta e descrizione. ?>">
						<a class="bg-list__link" href="<?php echo esc_url( $starter_item['url'] ); ?>">
							<<?php echo esc_html( $starter_tag ); ?> class="bg-list__title <?php echo esc_attr( $starter_size ); ?>"><span class="bg-list__name"><?php echo esc_html( wp_strip_all_tags( html_entity_decode( $starter_item['title'], ENT_QUOTES ) ) ); ?></span></<?php echo esc_html( $starter_tag ); ?>>
							<?php if ( $starter_item['label'] || $starter_item['subtitle'] ) : ?>
								<div class="bg-list__info <?php echo esc_attr( $starter_sub_size ); ?>">
									<?php if ( $starter_item['label'] ) : ?>
										<span class="bg-list__label"><?php echo esc_html( $starter_item['label'] ); ?></span>
									<?php endif; ?>
									<?php if ( $starter_item['subtitle'] ) : ?>
										<<?php echo esc_html( $starter_sub_tag ); ?> class="bg-list__subtitle <?php echo esc_attr( $starter_sub_size ); ?>"><?php echo esc_html( $starter_item['subtitle'] ); ?></<?php echo esc_html( $starter_sub_tag ); ?>>
									<?php endif; ?>
								</div>
							<?php endif; ?>
						</a>
					</li>
				<?php endforeach; ?>
			</ul>

			<?php if ( is_array( $starter_link ) && ! empty( $starter_link['url'] ) ) : ?>
				<div class="bg-list__foot">
					<a <?php echo starter_link_attrs( $starter_link, starter_button_class( starter_bf( 'link_stile' ), 'button button--light' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo starter_flip_text( starter_link_title( $starter_link, __( 'Vedi tutti', 'slug-theme' ) ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?><?php echo starter_link_icon( $starter_link ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></a>
				</div>
			<?php endif; ?>
		</div>
	</div>
</section>
