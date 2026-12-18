<?php
/**
 * Dati del blocco "Elenco con sfondo": quali contenuti mostrare e, per ognuno, nome, etichetta, sottotitolo, copertina e video.
 * Un nuovo tipo di contenuto funziona senza codice (titolo, riassunto, immagine in evidenza e, se c'è, un campo file con "video" nel nome).
 * Per casi particolari c'è il filtro starter_bg_list_item.
 *
 * @package Starter_Blocks_POC
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/* Indirizzo del video di un contenuto: il primo campo con "video" nel nome che contiene un file mp4 o webm (i link a YouTube e simili non valgono come sfondo). */
function starter_bg_list_video( $post_id ) {
	foreach ( starter_meta_fields_for( 'post_type', get_post_type( $post_id ) ) as $field ) {
		if ( ! in_array( $field['type'] ?? '', array( 'file', 'url' ), true ) || false === strpos( (string) ( $field['name'] ?? '' ), 'video' ) ) {
			continue;
		}

		$value = starter_meta_get( $field['name'], $post_id );
		$url   = is_array( $value ) ? ( $value['url'] ?? '' ) : ( is_numeric( $value ) ? wp_get_attachment_url( (int) $value ) : $value );

		if ( preg_match( '/\.(mp4|webm)(?:[?#].*)?$/i', (string) $url ) ) {
			return (string) $url;
		}
	}

	return '';
}

/* Sottotitolo: il riassunto scritto a mano; gli articoli senza riassunto usano l'inizio del testo, gli immobili il paragrafo di apertura. */
function starter_bg_list_subtitle( $post_id ) {
	$text = has_excerpt( $post_id ) ? get_the_excerpt( $post_id ) : '';

	if ( '' === $text && 'post' === get_post_type( $post_id ) ) {
		$text = get_the_excerpt( $post_id );
	} elseif ( '' === $text && 'immobile' === get_post_type( $post_id ) ) {
		$text = (string) starter_meta_get( 'apertura', $post_id );
	}

	return wp_trim_words( wp_strip_all_tags( $text ), 28, '…' );
}

/* Testo piccolo accanto al nome. */
function starter_bg_list_label( $post_id, $label ) {
	if ( 'zona' === $label && function_exists( 'starter_imm_get_zone_label' ) ) {
		return (string) starter_imm_get_zone_label( $post_id );
	}

	if ( 'prezzo' === $label && function_exists( 'starter_imm_get_price_label' ) ) {
		return (string) starter_imm_get_price_label( $post_id );
	}

	$taxonomy = 'contratto' === $label ? 'contratto' : ( 'categoria' === $label ? (string) key( starter_blocks_content_taxonomies( get_post_type( $post_id ) ) ) : '' );
	$terms    = $taxonomy ? get_the_terms( $post_id, $taxonomy ) : array();

	return $terms && ! is_wp_error( $terms ) ? $terms[0]->name : '';
}

/**
 * Voci del blocco.
 *
 * @param array $args type, mode (ultimi|categoria|mano), terms, ids, number, order, label, subtitle (bool), fallback (id immagine).
 * @return array[] id, title, url, label, subtitle, image (id allegato), video (url).
 */
function starter_bg_list_items( array $args ) {
	if ( ! isset( starter_blocks_content_types()[ $args['type'] ] ) ) {
		return array();
	}

	$query = array(
		'post_type'           => $args['type'],
		'post_status'         => 'publish',
		'posts_per_page'      => max( 1, min( 20, (int) $args['number'] ) ),
		'ignore_sticky_posts' => true,
		'no_found_rows'       => true,
	);

	if ( 'mano' === $args['mode'] ) {
		if ( ! $args['ids'] ) {
			return array();
		}

		$query['post__in']       = $args['ids'];
		$query['orderby']        = 'post__in';
		$query['posts_per_page'] = count( $args['ids'] );
	} elseif ( 'titolo' === $args['order'] ) {
		$query['orderby'] = 'title';
		$query['order']   = 'ASC';
	} elseif ( 'manuale' === $args['order'] ) {
		$query['orderby'] = array( 'menu_order' => 'ASC', 'date' => 'DESC' );
	}

	if ( 'categoria' === $args['mode'] && $args['terms'] ) {
		$tax = array( 'relation' => 'OR' );

		foreach ( array_keys( starter_blocks_content_taxonomies( $args['type'] ) ) as $taxonomy ) {
			$tax[] = array( 'taxonomy' => $taxonomy, 'terms' => $args['terms'] );
		}

		$query['tax_query'] = $tax; // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
	}

	$found = new WP_Query( $query );
	$items = array();

	update_post_thumbnail_cache( $found ); // Una sola lettura per tutte le immagini, invece di una per voce.

	foreach ( $found->posts as $post ) {
		$item = array(
			'id'       => $post->ID,
			'title'    => get_the_title( $post ),
			'url'      => get_permalink( $post ),
			'label'    => $args['label'] ? starter_bg_list_label( $post->ID, $args['label'] ) : '',
			'subtitle' => $args['subtitle'] ? starter_bg_list_subtitle( $post->ID ) : '',
			'image'    => (int) get_post_thumbnail_id( $post ),
			'video'    => starter_bg_list_video( $post->ID ),
		);

		$item['image'] = $item['image'] ? $item['image'] : (int) $args['fallback'];
		$items[]       = apply_filters( 'starter_bg_list_item', $item, $post );
	}

	return $items;
}
