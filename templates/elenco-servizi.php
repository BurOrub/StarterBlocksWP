<?php
/** Disegno del blocco "starter-theme/elenco-servizi" (React): lo stesso HTML che stampava il blocco. */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// $starter_items e $is_preview arrivano da starter_poc_render_servizi() (starter-blocks.php).

if ( ! is_array( $starter_items ) || ! $starter_items ) {
	if ( ! empty( $is_preview ) ) {
		echo '<p class="block-placeholder">' . esc_html__( 'Elenco servizi: aggiungi almeno un servizio.', 'slug-theme' ) . '</p>';
	}
	return;
}

// Starter Live: il marcatore dice quale campo mostra l'elemento. Icona (e titolo, se manca l'etichetta) compaiono due volte e cambiano insieme.
$starter_mark = static function ( $row, $field ) {
	return starter_live_attrs( array( 'src' => 'fieldnum', 'key' => 'voci_' . (int) $row . '_voci_' . $field ) );
};
$starter_svg  = static function ( $row, $item, $size ) use ( $starter_mark ) {
	return preg_replace( '/<svg\b/', '<svg' . $starter_mark( $row, 'icona' ), starter_icon( $item['voci_icona'] ? $item['voci_icona'] : 'key', $size, 1.9 ), 1 );
};

$starter_wrapper = get_block_wrapper_attributes( array( 'class' => 'alignfull content-block servizi' ) );
?>

<section <?php echo $starter_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="block-wrap servizi__grid">

		<nav class="servizi__nav" aria-label="<?php esc_attr_e( 'Servizi', 'slug-theme' ); ?>">
			<?php foreach ( $starter_items as $starter_row => $starter_item ) : ?>
				<?php
				$starter_id    = sanitize_title( (string) $starter_item['voci_id'] );
				$starter_field = '' !== trim( (string) $starter_item['voci_etichetta'] ) ? 'etichetta' : 'titolo';
				?>
				<?php if ( $starter_id ) : ?>
					<a href="#<?php echo esc_attr( $starter_id ); ?>" data-servizio="<?php echo esc_attr( $starter_id ); ?>">
						<span class="icon-circle"><?php echo $starter_svg( $starter_row, $starter_item, 18 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
						<span class="servizi__label-wrap"><span class="servizi__label"<?php echo $starter_mark( $starter_row, $starter_field ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo preg_replace( '~</?a\b[^>]*>~i', '', starter_inline( $starter_item[ 'voci_' . $starter_field ] ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span></span>
					</a>
				<?php endif; ?>
			<?php endforeach; ?>
		</nav>

		<div class="servizi__list">
			<?php foreach ( $starter_items as $starter_row => $starter_item ) : ?>
				<?php
				$starter_id    = sanitize_title( (string) $starter_item['voci_id'] );
				$starter_lines = preg_split( '/\r\n|\r|\n/', (string) $starter_item['voci_elenco'], -1, PREG_SPLIT_NO_EMPTY );
				$starter_cta   = ! empty( $starter_item['voci_cta'] ) ? $starter_item['voci_cta'] : null;
				?>
				<article class="servizi__item" <?php echo $starter_id ? 'id="' . esc_attr( $starter_id ) . '"' : ''; ?> data-reveal>
					<?php if ( $starter_item['voci_immagine'] ) : ?>
						<div class="servizi__photo">
							<?php echo wp_get_attachment_image( (int) $starter_item['voci_immagine'], 'large', false, array( 'loading' => 'lazy' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						</div>
					<?php endif; ?>

					<div class="servizi__body">
						<div class="servizi__head">
							<span class="icon-circle"><?php echo $starter_svg( $starter_row, $starter_item, 22 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
							<?php if ( $starter_item['voci_occhiello'] ) : ?>
								<span class="eyebrow"<?php echo $starter_mark( $starter_row, 'occhiello' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo starter_inline( $starter_item['voci_occhiello'] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
							<?php endif; ?>
						</div>
						<h2 class="title-h3 text-balance servizi__title"<?php echo $starter_mark( $starter_row, 'titolo' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo starter_inline( $starter_item['voci_titolo'] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></h2>
						<?php if ( $starter_item['voci_testo'] ) : ?>
							<p class="servizi__text"<?php echo $starter_mark( $starter_row, 'testo' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo starter_inline( $starter_item['voci_testo'] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></p>
						<?php endif; ?>

						<?php if ( $starter_lines ) : ?>
							<ul class="servizi__checks"<?php echo starter_live_attrs( array( 'src' => 'fieldlines', 'key' => 'voci_' . (int) $starter_row . '_voci_elenco' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
								<?php foreach ( $starter_lines as $starter_line ) : ?>
									<li><span class="checklist__mark"><?php echo starter_icon( 'check', 14, 2.5 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span><?php echo esc_html( trim( $starter_line ) ); ?></li>
								<?php endforeach; ?>
							</ul>
						<?php endif; ?>

						<?php if ( $starter_cta ) : ?>
							<a <?php echo starter_link_attrs( $starter_cta, starter_button_class( isset( $starter_item['voci_cta_stile'] ) ? $starter_item['voci_cta_stile'] : '', 'button button--outline servizi__button', 'servizi__button' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
								<?php echo starter_flip_text( starter_link_title( $starter_cta ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
								<?php echo starter_link_icon( $starter_cta, 'arrow-right' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							</a>
						<?php endif; ?>
					</div>
				</article>
			<?php endforeach; ?>
		</div>

	</div>
</section>
