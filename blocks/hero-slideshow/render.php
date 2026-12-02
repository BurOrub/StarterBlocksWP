<?php
/**
 * Blocco "Hero con slideshow": prima sezione della pagina, alta come lo schermo. Le foto cambiano in dissolvenza con uno zoom
 * lento; titolo (H1) e testo restano fissi in basso a sinistra, frecce e barrette in basso a destra.
 * Il movimento è in JS/scripts.js (initHeroSlideshow) e nel CSS del tema (si ferma con "riduci movimento"); le funzioni di disegno
 * (slide, frecce, barrette) sono in inc/block-helpers.php. La prima foto è precaricata, le altre in lazy.
 *
 * @package Starter_Theme
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$starter_ids   = array_values( array_filter( array_map( 'intval', (array) starter_bf( 'immagini' ) ) ) );
$starter_title = starter_bf( 'titolo' );
$starter_text  = starter_bf( 'testo' );

if ( ! $starter_ids && ! $starter_title ) {
	starter_block_placeholder( ! empty( $is_preview ), __( 'Hero con slideshow: aggiungi le foto e il titolo.', 'slug-theme' ) );
	return;
}

$starter_secs = starter_bf( 'durata' );
$starter_secs = null === $starter_secs || '' === $starter_secs ? 5 : max( 0, (int) $starter_secs );
$starter_zoom = starter_bool_field( starter_bf( 'zoom' ) );
$starter_nav  = starter_bool_field( starter_bf( 'navigazione' ) );
$starter_focus = starter_bf( 'fuoco_y' );
$starter_focus = null === $starter_focus || '' === $starter_focus ? 60 : max( 0, min( 100, (int) $starter_focus ) );
$starter_tag   = starter_heading_tag( 'titolo', 'h1' );

$starter_wrapper = get_block_wrapper_attributes(
	array(
		'class'             => 'alignfull hero-slideshow hero-section' . ( $starter_zoom ? '' : ' hero-slideshow--no-zoom' ),
		'style'             => '--hss-focus-y:' . $starter_focus . '%;',
		'data-hero-slideshow' => (string) ( $starter_secs * 1000 ),
	)
);
?>
<section <?php echo $starter_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php if ( $starter_ids ) : ?>
		<div class="hero-slideshow__slides" aria-hidden="true">
			<?php echo starter_slideshow_slides( $starter_ids, 'starter-hero', '(max-width: 819px) 300vw, 100vw' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</div>
	<?php endif; ?>

	<div class="hero-slideshow__veil" aria-hidden="true"></div>

	<div class="hero-slideshow__content">
		<div class="hero-slideshow__text">
			<?php if ( $starter_title ) : ?>
				<<?php echo esc_html( $starter_tag ); ?> class="hero-slideshow__title title-display"><?php echo starter_inline( $starter_title ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></<?php echo esc_html( $starter_tag ); ?>>
			<?php endif; ?>
			<?php if ( $starter_text ) : ?>
				<p class="hero-slideshow__lead"><?php echo starter_inline( $starter_text ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></p>
			<?php endif; ?>
		</div>

		<?php if ( $starter_nav ) : ?>
			<?php echo starter_slideshow_nav( count( $starter_ids ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		<?php endif; ?>
	</div>
</section>
