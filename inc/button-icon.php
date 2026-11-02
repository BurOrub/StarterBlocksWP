<?php
/**
 * Icona nei pulsanti nativi di Gutenberg (blocco "Pulsante"): la stessa libreria delle icone dei pulsanti dei blocchi del tema.
 * Si sceglie nella barra laterale del pulsante (src/button-icon.jsx); si salva nell'attributo "starterIcon" del blocco e compare a destra del testo.
 * Senza icona il pulsante resta com'è.
 *
 * @package Starter_Blocks_POC
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/* Attributo in più sul blocco Pulsante (nome dell'icona, vuoto = nessuna). */
add_filter(
	'register_block_type_args',
	function ( $args, $name ) {
		if ( 'core/button' === $name ) {
			$args['attributes']['starterIcon'] = array(
				'type'    => 'string',
				'default' => '',
			);
		}

		return $args;
	},
	10,
	2
);

/* Disegno sul sito: l'icona entra nel link, dopo il testo. */
add_filter(
	'render_block_core/button',
	function ( $html, $block ) {
		$icon = isset( $block['attrs']['starterIcon'] ) ? sanitize_key( (string) $block['attrs']['starterIcon'] ) : '';

		if ( '' === $icon || ! function_exists( 'starter_icon' ) || ! function_exists( 'starter_icon_exists' ) || ! starter_icon_exists( $icon ) ) {
			return $html;
		}

		$tags = new WP_HTML_Tag_Processor( $html );

		if ( ! $tags->next_tag( array( 'tag_name' => 'a', 'class_name' => 'wp-block-button__link' ) ) ) {
			return $html;
		}

		$tags->add_class( 'has-starter-icon' );
		$html = $tags->get_updated_html();
		$pos  = strrpos( $html, '</a>' );

		return false === $pos ? $html : substr_replace( $html, starter_icon( $icon, 16, 2 ), $pos, 0 );
	},
	20, // Dopo il filtro del tema che mette il testo nella struttura dell'animazione: l'icona resta fuori dal testo.
	2
);
