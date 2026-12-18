<?php
/**
 * Blocco "Immobili — Mappa": gli immobili sulla mappa, con filtri e scheda al clic.
 * Dati e stile in inc/modules/immobili/immobili-map.php del tema; la mappa la disegna JS/immobili-map.js.
 *
 * @package Starter_Blocks_POC
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Plugin aggiornato prima del tema, o modulo Immobili spento.
if ( ! function_exists( 'starter_imm_map_canvas' ) ) {
	starter_block_placeholder( ! empty( $is_preview ), __( 'Immobili — Mappa: serve Orub Starter Theme 1.0.23 o successivo, con il modulo Immobili acceso.', 'slug-theme' ) );
	return;
}

$starter_taxonomies = starter_imm_map_taxonomies();
$starter_main       = (string) ( starter_bf( 'filtro' ) ?? '' ) ?: 'contratto';
$starter_main       = isset( $starter_taxonomies[ $starter_main ] ) ? $starter_main : '';
$starter_extra      = array();

foreach ( array( 'zona' => true, 'tipologia' => true, 'stato_lavori' => true, 'contratto' => false ) as $starter_slug => $starter_default ) {
	if ( $starter_slug !== $starter_main && starter_bool_field( starter_bf( 'tendina_' . $starter_slug ), $starter_default ) ) {
		$starter_extra[] = $starter_slug;
	}
}

$starter_map   = starter_imm_map_items( array_values( array_filter( array_merge( array( $starter_main ), $starter_extra ) ) ) );
$starter_items = $starter_map['items'];

if ( ! $starter_items ) {
	starter_block_placeholder( ! empty( $is_preview ), __( 'Immobili — Mappa: nessun immobile ha una posizione. Si mette nella scheda dell\'immobile, “Posizione”.', 'slug-theme' ) );
	return;
}

// Filtro principale: un colore per categoria, nell'ordine dei pulsanti (dopo il quarto si ricomincia).
$starter_terms  = $starter_main ? starter_imm_map_options( $starter_main, $starter_items ) : array();
$starter_colors = array();
$starter_i      = 0;

foreach ( $starter_terms as $starter_slug => $starter_name ) {
	$starter_n                       = $starter_i++ % 4;
	$starter_pick                    = (string) starter_bf( 'colore_' . ( $starter_n + 1 ) );
	$starter_colors[ $starter_slug ] = starter_resolve_named_color( $starter_pick ) ?: starter_resolve_named_color( array( 'slot_3', 'slot_6', 'slot_5', 'slot_4' )[ $starter_n ] ) ?: '#333333';
}

// Tendine: solo quelle con almeno due scelte.
$starter_selects = array();

foreach ( $starter_extra as $starter_slug ) {
	$starter_options = starter_imm_map_options( $starter_slug, $starter_items );

	if ( count( $starter_options ) > 1 ) {
		$starter_selects[ $starter_slug ] = $starter_options;
	}
}

$starter_styles  = starter_imm_map_styles();
$starter_style   = (string) starter_bf( 'stile' );
$starter_boxed   = 'contenuto' === starter_bf( 'larghezza' );
$starter_height  = array( 'bassa' => '480px', 'alta' => 'min(820px, 88svh)' )[ (string) starter_bf( 'altezza' ) ] ?? '640px';
$starter_eyebrow = starter_bf( 'occhiello' );
$starter_title   = starter_bf( 'titolo' );
$starter_text    = starter_bf( 'testo' );
$starter_link    = starter_bf( 'link' );
$starter_tags    = starter_section_heading_tags( (bool) $starter_eyebrow );
$starter_size    = starter_font_size_class( (string) starter_bf( 'titolo_dimensione' ) );
$starter_wrapper = get_block_wrapper_attributes(
	array(
		'class'        => 'alignfull content-block imm-map ' . ( $starter_boxed ? 'imm-map--box' : 'imm-map--full' ),
		'style'        => '--imm-map-height:' . $starter_height . ';',
		'data-imm-map' => '',
	)
);
$starter_total   = count( $starter_items );
?>

<section <?php echo $starter_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="block-wrap">
		<?php if ( $starter_eyebrow || $starter_title || $starter_text || $starter_link ) : ?>
			<div class="section-head" data-reveal>
				<div class="section-head__text">
					<?php if ( $starter_eyebrow ) : ?>
						<<?php echo esc_html( $starter_tags['eyebrow'] ); ?> class="eyebrow"><?php echo starter_inline( $starter_eyebrow ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></<?php echo esc_html( $starter_tags['eyebrow'] ); ?>>
					<?php endif; ?>
					<?php if ( $starter_title ) : ?>
						<<?php echo esc_html( $starter_tags['title'] ); ?> class="text-balance <?php echo esc_attr( $starter_size ); ?>"><?php echo starter_inline( $starter_title ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></<?php echo esc_html( $starter_tags['title'] ); ?>>
					<?php endif; ?>
					<?php if ( $starter_text ) : ?>
						<p class="txt"><?php echo starter_inline( $starter_text ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></p>
					<?php endif; ?>
				</div>
				<?php if ( $starter_link ) : ?>
					<a <?php echo starter_link_attrs( $starter_link, starter_button_class( starter_bf( 'link_stile' ), 'button button--outline' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
						<?php echo starter_flip_text( starter_link_title( $starter_link, __( 'Scopri gli immobili', 'slug-theme' ) ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						<?php echo starter_link_icon( $starter_link, 'arrow-right' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
					</a>
				<?php endif; ?>
			</div>
		<?php endif; ?>

		<?php if ( count( $starter_terms ) > 1 || $starter_selects ) : ?>
			<div class="filters-toolbar imm-map__bar">
				<?php if ( count( $starter_terms ) > 1 ) : ?>
					<div class="imm-map__pills" role="group" aria-label="<?php echo esc_attr( $starter_taxonomies[ $starter_main ] ); ?>">
						<button type="button" class="imm-map__pill" data-imm-map-term="" aria-pressed="true"><?php esc_html_e( 'Tutti', 'slug-theme' ); ?> <span class="imm-map__number" data-imm-map-number><?php echo (int) $starter_total; ?></span></button>
						<?php foreach ( $starter_terms as $starter_slug => $starter_name ) : ?>
							<?php
							$starter_number = count(
								array_filter(
									$starter_items,
									static function ( $item ) use ( $starter_main, $starter_slug ) {
										return in_array( (string) $starter_slug, $item['terms'][ $starter_main ], true );
									}
								)
							);
							?>
							<button type="button" class="imm-map__pill" data-imm-map-term="<?php echo esc_attr( $starter_slug ); ?>" aria-pressed="false" style="--imm-map-color:<?php echo esc_attr( $starter_colors[ $starter_slug ] ); ?>"><span class="imm-map__dot" aria-hidden="true"></span><?php echo esc_html( $starter_name ); ?> <span class="imm-map__number" data-imm-map-number><?php echo (int) $starter_number; ?></span></button>
						<?php endforeach; ?>
					</div>
				<?php endif; ?>

				<?php foreach ( $starter_selects as $starter_slug => $starter_options ) : ?>
					<div class="imm-map__select">
						<select data-imm-map-select="<?php echo esc_attr( $starter_slug ); ?>" aria-label="<?php echo esc_attr( $starter_taxonomies[ $starter_slug ] ); ?>">
							<option value=""><?php echo esc_html( starter_imm_map_all_label( $starter_slug ) ); ?></option>
							<?php foreach ( $starter_options as $starter_value => $starter_name ) : ?>
								<option value="<?php echo esc_attr( $starter_value ); ?>"><?php echo esc_html( $starter_name ); ?></option>
							<?php endforeach; ?>
						</select>
					</div>
				<?php endforeach; ?>

				<p class="filters-toolbar__count" data-imm-map-count aria-live="polite"><?php echo esc_html( 1 === $starter_total ? __( '1 immobile', 'slug-theme' ) : sprintf( /* translators: %d: numero di immobili. */ __( '%d immobili', 'slug-theme' ), $starter_total ) ); ?></p>
			</div>
		<?php endif; ?>
	<?php if ( ! $starter_boxed ) : ?>
		</div>
	<?php endif; ?>

	<?php if ( ! empty( $is_preview ) ) : ?>
		<p class="imm-map__preview">
			<?php
			echo esc_html(
				sprintf(
					/* translators: 1: immobili sulla mappa, 2: immobili senza posizione. */
					__( 'La mappa si vede sul sito. Immobili sulla mappa: %1$d. Senza posizione: %2$d.', 'slug-theme' ),
					$starter_total,
					$starter_map['missing']
				)
			);
			?>
		</p>
	<?php else : ?>
		<?php
		starter_imm_map_canvas(
			$starter_items,
			array(
				'style'   => isset( $starter_styles[ $starter_style ] ) ? $starter_style : 'chiara',
				'main'    => $starter_main,
				'colors'  => $starter_colors,
				'labels'  => $starter_terms,
				'cluster' => starter_bool_field( starter_bf( 'raggruppa' ) ),
				'label'   => __( 'Mappa degli immobili', 'slug-theme' ),
			)
		);
		?>
	<?php endif; ?>

	<?php if ( $starter_boxed ) : ?>
		</div>
	<?php endif; ?>
</section>
