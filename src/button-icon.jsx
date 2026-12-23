/**
 * Icona nei pulsanti nativi di Gutenberg: riquadro "Icona" nella barra laterale del blocco Pulsante, con la libreria delle icone del tema.
 * Il valore sta nell'attributo "starterIcon" (registrato dal PHP, inc/button-icon.php); il disegno sul sito lo fa il PHP.
 */
import { IconField, iconDataUri, useIconLibrary } from './shared';
/* Testi dell'editor nella lingua del sito (traduzioni di Orub Blocks, passate dal PHP). */
const __ = ( text ) => wp.i18n.__( text, 'starter-blocks' );


const { addFilter } = wp.hooks;
const { createHigherOrderComponent } = wp.compose;
const { InspectorControls } = wp.blockEditor;
const { PanelBody } = wp.components;
const { Fragment } = wp.element;

// L'attributo anche lato editor (altrimenti non verrebbe salvato).
addFilter( 'blocks.registerBlockType', 'starter/button-icon-attr', ( settings, name ) => {
	if ( 'core/button' !== name ) {
		return settings;
	}

	return { ...settings, attributes: { ...settings.attributes, starterIcon: { type: 'string', default: '' } } };
} );

const withIconPanel = createHigherOrderComponent( ( BlockEdit ) => ( props ) => {
	if ( 'core/button' !== props.name ) {
		return <BlockEdit { ...props } />;
	}

	const { attributes, setAttributes } = props;

	return (
		<Fragment>
			<BlockEdit { ...props } />
			<InspectorControls>
				<PanelBody title={ __( 'Icona nel pulsante' ) } initialOpen={ !! attributes.starterIcon }>
					<IconField label={ __( 'Icona a destra del testo' ) } allowNone emptyLabel={ __( 'Nessuna icona' ) } value={ attributes.starterIcon || '' } onChange={ ( v ) => setAttributes( { starterIcon: v } ) } />
					<p style={ { fontSize: 12, margin: '8px 0 0', opacity: 0.7 } }>{ __( 'L\'icona compare sul sito, a destra del testo.' ) }</p>
				</PanelBody>
			</InspectorControls>
		</Fragment>
	);
}, 'withStarterButtonIcon' );

addFilter( 'editor.BlockEdit', 'starter/button-icon-panel', withIconPanel );

/* Nell'editor l'icona si vede dentro il pulsante: il blocco riceve il nome della classe e l'icona come variabile CSS (CSS/gutenberg.css disegna il resto). */
const withIconPreview = createHigherOrderComponent( ( BlockListBlock ) => ( props ) => {
	useIconLibrary();

	if ( 'core/button' !== props.name || ! props.attributes || ! props.attributes.starterIcon ) {
		return <BlockListBlock { ...props } />;
	}

	const uri = iconDataUri( props.attributes.starterIcon );

	if ( ! uri ) {
		return <BlockListBlock { ...props } />;
	}

	return (
		<BlockListBlock
			{ ...props }
			className={ ( props.className ? props.className + ' ' : '' ) + 'has-starter-icon-edit' }
			wrapperProps={ { ...( props.wrapperProps || {} ), style: { ...( ( props.wrapperProps || {} ).style || {} ), '--starter-icon': uri } } }
		/>
	);
}, 'withStarterButtonIconPreview' );

addFilter( 'editor.BlockListBlock', 'starter/button-icon-preview', withIconPreview );
