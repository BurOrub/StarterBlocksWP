/* Pezzi condivisi dai blocchi: icone, foto, link. */
/* Testi dell'editor nella lingua del sito (traduzioni di Orub Blocks, passate dal PHP). */
const __ = ( text ) => wp.i18n.__( text, 'starter-blocks' );

const { InspectorControls, MediaUpload, MediaUploadCheck, LinkControl } = wp.blockEditor;
const { Button, Popover, SearchControl, TextControl, CheckboxControl } = wp.components;
const { useState, useEffect } = wp.element;
const { useSelect } = wp.data;
const apiFetch = wp.apiFetch;

/* Scelte di un menu: valore => etichetta. Le scelte raggruppate (gruppo => { valore => etichetta }) diventano un'intestazione non selezionabile seguita dalle sue voci. */

/* Stile comune dei pannelli di modifica (finestra dei blocchi, riquadro dei contenuti): etichette tutte uguali, riquadri grigi per i campi complessi. */
const STYLE_ID = 'starter-fields-style';

if ( typeof document !== 'undefined' && ! document.getElementById( STYLE_ID ) ) {
	const el = document.createElement( 'style' );

	el.id = STYLE_ID;
	el.textContent = `
.starter-fields__label,.starter-fields .components-base-control__label,.starter-fields .components-input-control__label{display:block!important;margin:0 0 6px!important;padding:0!important;font-size:11px!important;font-weight:500!important;line-height:1.4!important;text-transform:uppercase!important;letter-spacing:.02em;color:#1e1e1e}
.starter-fields .components-input-control,.starter-fields .components-select-control{margin:0!important}
.starter-fields .components-flex{gap:0!important}
.starter-fields .components-base-control{margin:0}
.starter-fields .components-base-control__field{margin:0}
.starter-card{padding:12px 14px;background:#f6f7f7;border:1px solid #e2e4e7;border-radius:6px}
.starter-card .components-text-control__input,.starter-card .components-select-control__input{background:#fff}
.starter-check .components-base-control__field,.starter-check .components-toggle-control__label{margin:0!important}.starter-check .components-flex{gap:0}.starter-section{grid-column:1/-1;margin:6px 0 0;padding-top:14px;border-top:1px solid #dcdcde;font-size:12px;line-height:1.5;color:#50575e}
.starter-link__head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:0 0 6px}
.starter-link__head .starter-fields__label{margin:0}
.starter-link__hint{font-size:11px;color:#757575;white-space:nowrap}
.starter-link__row{display:flex;gap:8px;align-items:stretch;margin-top:8px}
.starter-link__url{flex:1;min-width:0;justify-content:flex-start!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.starter-link__tools{display:flex;justify-content:flex-end;align-items:center;gap:18px;margin-top:10px}
.starter-fields .starter-poc-icon .components-button.is-secondary{background:#fff}
`;
	document.head.appendChild( el );
}

export const toChoices = ( obj ) =>
	Object.keys( obj || {} ).flatMap( ( value ) => {
		const label = obj[ value ];

		if ( label && 'object' === typeof label ) {
			return [ { value: '__group_' + value, label: value, disabled: true }, ...Object.keys( label ).map( ( v ) => ( { value: v, label: '\u00a0\u00a0' + label[ v ] } ) ) ];
		}

		return [ { value, label } ];
	} );

/* ------------------------------------------------------------------ icone (libreria del tema via REST) */

let iconLibrary = null;
let iconRequest = null;

export function loadIcons() {
	if ( iconLibrary ) {
		return Promise.resolve( iconLibrary );
	}

	if ( ! iconRequest ) {
		iconRequest = apiFetch( { path: '/starter/v1/icons' } ).then( ( lib ) => {
			iconLibrary = lib;
			return lib;
		} );
	}

	return iconRequest;
}

export function Icon( { name, size = 22 } ) {
	const markup = iconLibrary && iconLibrary.icons ? iconLibrary.icons[ name ] : '';

	if ( ! markup || ( iconLibrary.svgs && iconLibrary.svgs[ name ] ) ) {
		return <span style={ { fontSize: 11, opacity: 0.7 } }>{ name || '—' }</span>;
	}

	return (
		<svg
			width={ size }
			height={ size }
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
			style={ { fill: 'none' } } /* I pulsanti di WordPress riempiono gli svg: le icone sono a contorno. */
			dangerouslySetInnerHTML={ { __html: markup } }
		/>
	);
}

export function IconField( { value, onChange, label = __( 'Icona' ), allowNone = false, emptyLabel = __( 'Nessuna' ), compact = false } ) {
	const [ open, setOpen ] = useState( false );
	const [ search, setSearch ] = useState( '' );
	const [ , refresh ] = useState( 0 );

	useEffect( () => {
		loadIcons().then( () => refresh( ( n ) => n + 1 ) );
	}, [] );

	const names = iconLibrary ? Object.keys( iconLibrary.icons ) : [];
	const q = search.trim().toLowerCase();
	const found = ( q ? names.filter( ( n ) => n.includes( q ) || ( iconLibrary.keywords[ n ] || '' ).toLowerCase().includes( q ) ) : names ).slice( 0, 48 );

	return (
		<div className="starter-poc-icon">
			{ ! compact && <span className="starter-fields__label">{ label }</span> }
			<Button variant="secondary" label={ compact ? label : undefined } showTooltip={ compact } onClick={ () => setOpen( ! open ) } style={ compact ? { minWidth: 40, height: 40, justifyContent: 'center', padding: '0 10px', whiteSpace: 'nowrap' } : { width: 44, height: 44, justifyContent: 'center', padding: 0 } }>
				{ allowNone ? ( value ? <Icon name={ value } /> : <span style={ { fontSize: 11 } }>{ undefined === value ? 'Icona: predef.' : '+ Icona' }</span> ) : <Icon name={ value || 'key' } /> }
			</Button>
			{ open && (
				<Popover onClose={ () => setOpen( false ) } placement="left-start" focusOnMount="firstElement">
					<div style={ { padding: 12, width: 280 } }>
						<SearchControl value={ search } onChange={ setSearch } label={ __( 'Cerca icona' ) } __nextHasNoMarginBottom />
						<div style={ { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4, marginTop: 8, maxHeight: 240, overflow: 'auto' } }>
							{ found.map( ( n ) => (
								<Button
									key={ n }
									variant={ n === value ? 'primary' : 'tertiary' }
									label={ n }
									showTooltip
									onClick={ () => {
										onChange( n );
										setOpen( false );
									} }
									style={ { justifyContent: 'center', padding: 4 } }
								>
									<Icon name={ n } size={ 20 } />
								</Button>
							) ) }
						</div>
					</div>
				</Popover>
			) }
		</div>
	);
}

/* ------------------------------------------------------------------ foto e link */

export function ImageField( { value, onChange, label = __( 'Foto' ) } ) {
	const id = parseInt( value, 10 ) || 0;
	const media = useSelect( ( select ) => ( id ? select( 'core' ).getMedia( id ) : null ), [ id ] );
	const thumb = media && media.media_details && media.media_details.sizes && media.media_details.sizes.thumbnail ? media.media_details.sizes.thumbnail.source_url : media && media.source_url;

	return (
		<div style={ { marginBottom: 16 } }>
			<span className="starter-fields__label">{ label }</span>
			<MediaUploadCheck>
				<MediaUpload
					allowedTypes={ [ 'image' ] }
					value={ id }
					onSelect={ ( m ) => onChange( m.id ) }
					render={ ( { open } ) => (
						<div style={ { display: 'flex', gap: 8, alignItems: 'center' } }>
							{ thumb && <img src={ thumb } alt="" style={ { width: 64, height: 64, objectFit: 'cover', borderRadius: 4 } } /> }
							<Button variant="secondary" onClick={ open }>{ id ? __( 'Cambia' ) : __( 'Scegli foto' ) }</Button>
							{ id ? <Button variant="link" isDestructive onClick={ () => onChange( '' ) }>{ __( 'Togli' ) }</Button> : null }
						</div>
					) }
				/>
			</MediaUploadCheck>
		</div>
	);
}

/*
 * Pulsante o link: testo scritto a mano, indirizzo scelto dalle pagine (o incollato) e, se serve, un'icona a destra del testo.
 * Il testo NON viene preso dal titolo della pagina scelta. Valore: { title, url, target, icon } ('' se vuoto); icon '' = nessuna icona.
 * L'icona si offre solo nei blocchi (non nelle schede dei contenuti).
 */
export function LinkField( { value, onChange, label = __( 'Pulsante' ) } ) {
	const [ open, setOpen ] = useState( false );
	const link = value && 'object' === typeof value ? value : { title: '', url: '', target: '' };
	const withIcon = ! window.starterMeta;
	const set = ( patch ) => {
		const next = { title: '', url: '', target: '', ...link, ...patch };

		// Un link nuovo non ha ancora scelto l'icona: da qui in poi vale "nessuna", finché non ne sceglie una.
		if ( withIcon && undefined === next.icon ) {
			next.icon = '';
		}

		onChange( next.title || next.url ? next : '' );
	};

	return (
		<div>
			<div className="starter-link__head">
				<span className="starter-fields__label">{ label }</span>
				<span className="starter-link__hint">{ __( 'Testo, link e icona' ) }</span>
			</div>
			<TextControl label={ __( 'Testo del pulsante' ) } hideLabelFromVision placeholder={ __( 'Testo del pulsante' ) } value={ link.title || '' } onChange={ ( v ) => set( { title: v } ) } __nextHasNoMarginBottom />
			<div className="starter-link__row">
				<Button variant="secondary" className="starter-link__url" onClick={ () => setOpen( ! open ) } style={ { height: 40 } }>
					{ link.url ? link.url : __( 'Scegli il link…' ) }
				</Button>
				{ withIcon && <IconField compact label={ __( 'Icona a destra del testo' ) } allowNone emptyLabel={ __( 'Nessuna icona' ) } value={ link.icon } onChange={ ( v ) => set( { icon: v } ) } /> }
			</div>
			{ link.url ? (
				<div className="starter-link__tools">
					<CheckboxControl label={ __( 'Apri in una nuova scheda' ) } checked={ '_blank' === link.target } onChange={ ( on ) => set( { target: on ? '_blank' : '' } ) } __nextHasNoMarginBottom />
					<Button variant="link" isDestructive onClick={ () => set( { url: '', target: '' } ) }>{ __( 'Togli il link' ) }</Button>
				</div>
			) : null }
			{ open && (
				<Popover onClose={ () => setOpen( false ) } placement="left-start" focusOnMount="firstElement">
					<LinkControl
						value={ link.url ? { url: link.url } : null }
						settings={ [] }
						onChange={ ( v ) => {
							if ( v && v.url ) {
								set( { url: v.url } ); // Solo l'indirizzo: il testo resta quello scritto da chi compila il blocco.
							}
						} }
						onRemove={ () => {
							set( { url: '', target: '' } );
							setOpen( false );
						} }
					/>
				</Popover>
			) }
		</div>
	);
}

/* Icona come immagine per CSS (data URI): serve a mostrarla nell'editor dentro i pulsanti nativi, con "mask" e il colore del testo. '' se la libreria non è ancora pronta. */
export function iconDataUri( name ) {
	const markup = iconLibrary && iconLibrary.icons ? iconLibrary.icons[ name ] : '';

	if ( ! markup ) {
		return '';
	}

	const custom = iconLibrary.svgs && iconLibrary.svgs[ name ];
	const brand = 0 === String( name ).indexOf( 'brand-' );
	const paint = brand ? 'fill="#000" stroke="none"' : 'fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ custom ? custom.vb : '0 0 24 24' }" ${ custom ? '' : paint }>${ markup }</svg>`;

	return `url("data:image/svg+xml,${ encodeURIComponent( svg ) }")`;
}

/* Rende il componente di nuovo quando la libreria delle icone è arrivata. */
export function useIconLibrary() {
	const [ , refresh ] = useState( 0 );

	useEffect( () => {
		loadIcons().then( () => refresh( ( n ) => n + 1 ) );
	}, [] );
}
