<?php
/**
 * Traduzioni di Orub Blocks: in italiano restano i testi originali; ogni altra lingua senza un file proprio usa l'inglese,
 * e una lingua con un file incompleto prende dall'inglese i testi che le mancano.
 *
 * @package starter-blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

load_plugin_textdomain( 'starter-blocks', false, basename( dirname( __DIR__ ) ) . '/languages' );

/* Lingua senza file proprio: WordPress cerca comunque nella cartella languages/, dove poi si carica l'inglese. */
add_filter(
	'lang_dir_for_domain',
	static function ( $path, $domain, $locale ) {
		return ! $path && 'starter-blocks' === $domain && 0 !== strpos( (string) $locale, 'it' ) ? dirname( __DIR__ ) . '/languages/' : $path;
	},
	10,
	3
);

/* Prima il file della lingua (se c'è), poi l'inglese: a parità di testo vince il primo caricato. */
add_filter(
	'override_load_textdomain',
	static function ( $override, $domain, $mofile, $locale = null ) {
		static $busy = false;

		$locale = $locale ? $locale : determine_locale();

		if ( $busy || 'starter-blocks' !== $domain || 0 === strpos( (string) $locale, 'it' ) ) {
			return $override;
		}

		$english = dirname( __DIR__ ) . '/languages/' . 'starter-blocks-en_US.mo';
		$busy    = true;

		if ( $mofile !== $english && is_readable( $mofile ) ) {
			load_textdomain( $domain, $mofile, $locale );
		}

		load_textdomain( $domain, $english, $locale );
		$busy = false;

		return true;
	},
	10,
	4
);

/*
 * Testi visibili di block.json, fields.json e meta/*.json nella lingua del sito. Si traduce solo ciò che si legge
 * (etichette, testi delle scelte, segnaposto): chiavi, nomi e valori salvati restano in italiano, così i dati non cambiano.
 */
function starter_blocks_i18n( $data, $type = '' ) {
	if ( ! is_array( $data ) ) {
		return $data;
	}

	$type = isset( $data['type'] ) && is_string( $data['type'] ) ? $data['type'] : $type;

	foreach ( $data as $key => $value ) {
		if ( is_string( $value ) && '' !== $value && in_array( $key, array( 'label', 'title', 'description', 'instructions', 'placeholder', 'button_label', 'message', 'prepend', 'append' ), true ) ) {
			$data[ $key ] = __( $value, 'starter-blocks' ); // phpcs:ignore WordPress.WP.I18n.NonSingularStringLiteralText -- testi dei file JSON, raccolti nel catalogo da tools.
		} elseif ( 'default_value' === $key && is_string( $value ) && in_array( $type, array( 'text', 'textarea', 'wysiwyg' ), true ) && '' !== $value ) {
			$data[ $key ] = __( $value, 'starter-blocks' ); // phpcs:ignore WordPress.WP.I18n.NonSingularStringLiteralText
		} elseif ( ( 'choices' === $key || 'keywords' === $key ) && is_array( $value ) ) {
			foreach ( $value as $choice => $text ) {
				$data[ $key ][ $choice ] = is_string( $text ) && '' !== $text ? __( $text, 'starter-blocks' ) : $text; // phpcs:ignore WordPress.WP.I18n.NonSingularStringLiteralText
			}
		} elseif ( is_array( $value ) && 'conditional_logic' !== $key ) {
			$data[ $key ] = starter_blocks_i18n( $value, $type );
		}
	}

	return $data;
}

/* Le traduzioni di Orub Blocks anche per l'editor React (wp.i18n), prima dello script indicato. In italiano non serve nulla. */
function starter_blocks_js_i18n( $handle ) {
	$translations = get_translations_for_domain( 'starter-blocks' );
	$data         = array( '' => array( 'domain' => 'starter-blocks' ) );

	foreach ( (array) $translations->entries as $entry ) {
		if ( ! empty( $entry->translations ) && '' === (string) $entry->context ) {
			$data[ $entry->singular ] = $entry->translations;
		}
	}

	if ( count( $data ) > 1 ) {
		wp_add_inline_script( $handle, 'wp.i18n.setLocaleData( ' . wp_json_encode( $data ) . ', "starter-blocks" );', 'before' );
	}
}
