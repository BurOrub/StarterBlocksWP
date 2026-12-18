<?php
/**
 * Campi che scelgono contenuti di qualunque tipo (Portfolio, Immobili, articoli, CPT futuri): content_type, content_terms, content_posts.
 * L'editor legge da qui tipi, categorie e contenuti: alcuni tipi (es. Immobili) non sono nelle API di WordPress, quindi serve un indirizzo proprio.
 *
 * @package Starter_Blocks_POC
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/* Tipi di contenuto tra cui scegliere: slug => nome. Un nuovo tipo pubblico compare da solo; i prodotti restano fuori (hanno i loro blocchi). */
function starter_blocks_content_types() {
	$types = array();

	foreach ( get_post_types( array( 'public' => true ), 'objects' ) as $type ) {
		if ( ! in_array( $type->name, array( 'attachment', 'page', 'product' ), true ) ) {
			$types[ $type->name ] = $type->labels->name;
		}
	}

	return (array) apply_filters( 'starter_blocks_content_types', $types );
}

/* Tassonomie che dividono in categorie un tipo di contenuto (quelle visibili in amministrazione, senza tag né formati). */
function starter_blocks_content_taxonomies( $type ) {
	$found = array();

	foreach ( get_object_taxonomies( $type, 'objects' ) as $taxonomy ) {
		if ( $taxonomy->show_ui && 'post_tag' !== $taxonomy->name ) {
			$found[ $taxonomy->name ] = $taxonomy->labels->singular_name;
		}
	}

	return $found;
}

add_action(
	'rest_api_init',
	function () {
		register_rest_route(
			'starter-blocks/v1',
			'/content',
			array(
				'methods'             => 'GET',
				'permission_callback' => static function () {
					return current_user_can( 'edit_posts' );
				},
				'args'                => array(
					'type'    => array( 'sanitize_callback' => 'sanitize_key', 'default' => '' ),
					'what'    => array( 'sanitize_callback' => 'sanitize_key', 'default' => 'types' ),
					'search'  => array( 'sanitize_callback' => 'sanitize_text_field', 'default' => '' ),
					'include' => array( 'sanitize_callback' => 'wp_parse_id_list', 'default' => array() ),
				),
				'callback'            => 'starter_blocks_content_endpoint',
			)
		);
	}
);

/* what = types | terms | posts. Restituisce sempre un elenco di { id, label }. */
function starter_blocks_content_endpoint( WP_REST_Request $request ) {
	$types = starter_blocks_content_types();
	$what  = $request['what'];
	$type  = $request['type'];
	$out   = array();

	if ( 'types' === $what ) {
		foreach ( $types as $slug => $label ) {
			$out[] = array( 'id' => $slug, 'label' => $label );
		}

		return $out;
	}

	if ( ! isset( $types[ $type ] ) ) {
		return $out;
	}

	if ( 'terms' === $what ) {
		$taxonomies = starter_blocks_content_taxonomies( $type );
		$terms      = $taxonomies ? get_terms( array( 'taxonomy' => array_keys( $taxonomies ), 'hide_empty' => false ) ) : array();

		foreach ( is_wp_error( $terms ) ? array() : $terms as $term ) {
			$out[] = array(
				'id'    => $term->term_id,
				'label' => ( count( $taxonomies ) > 1 ? $taxonomies[ $term->taxonomy ] . ': ' : '' ) . html_entity_decode( $term->name, ENT_QUOTES ),
			);
		}

		// Raggruppate per tassonomia, poi in ordine alfabetico
		usort(
			$out,
			static function ( $a, $b ) {
				return strnatcasecmp( $a['label'], $b['label'] );
			}
		);

		return $out;
	}

	$args = array(
		'post_type'      => $type,
		'post_status'    => 'publish',
		'posts_per_page' => $request['include'] ? 100 : 12,
		'no_found_rows'  => true,
	);

	if ( $request['include'] ) {
		$args['post__in'] = $request['include'];
	} elseif ( '' !== $request['search'] ) {
		$args['s'] = $request['search'];
	}

	foreach ( ( new WP_Query( $args ) )->posts as $post ) {
		$out[] = array( 'id' => $post->ID, 'label' => html_entity_decode( get_the_title( $post ), ENT_QUOTES ) );
	}

	return $out;
}
