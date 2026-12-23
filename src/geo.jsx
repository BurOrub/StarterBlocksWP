/**
 * Campo "Posizione sulla mappa": cerca l'indirizzo, poi il segnaposto si trascina (o si clicca sulla mappa).
 * Valore: "latitudine,longitudine". Libreria e stile della mappa li fornisce il tema (window.starterMeta.map); senza, resta il campo di testo.
 */
/* Testi dell'editor nella lingua del sito (traduzioni di Orub Blocks, passate dal PHP). */
const __ = ( text ) => wp.i18n.__( text, 'starter-blocks' );

const { useState, useEffect, useRef } = wp.element;
const { TextControl, Button } = wp.components;
const apiFetch = wp.apiFetch;

let library;

/* MapLibre: si scarica solo aprendo la scheda "Posizione". */
function loadLibrary( urls ) {
	if ( window.maplibregl ) {
		return Promise.resolve();
	}
	if ( ! library ) {
		library = new Promise( ( done, fail ) => {
			const link = document.createElement( 'link' );
			link.rel = 'stylesheet';
			link.href = urls.css;
			document.head.appendChild( link );

			const script = document.createElement( 'script' );
			script.src = urls.js;
			script.onload = done;
			script.onerror = fail;
			document.head.appendChild( script );
		} );
	}
	return library;
}

const parse = ( value ) => {
	const m = /^\s*(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)\s*$/.exec( value || '' );
	return m ? { lat: Number( m[ 1 ] ), lng: Number( m[ 2 ] ) } : null;
};

export function GeoField( { label, value, address, onChange } ) {
	const config = ( window.starterMeta && window.starterMeta.map ) || null;
	const box = useRef();
	const map = useRef();
	const marker = useRef();
	const change = useRef( onChange );
	const [ busy, setBusy ] = useState( false );
	const [ found, setFound ] = useState( [] );
	const [ notice, setNotice ] = useState( '' );

	change.current = onChange;

	const save = ( { lat, lng } ) => change.current( `${ lat.toFixed( 6 ) },${ lng.toFixed( 6 ) }` );

	useEffect( () => {
		let gone = false;

		if ( config ) {
			loadLibrary( config ).then( () => {
				if ( gone || ! box.current ) {
					return;
				}

				const start = parse( value );

				map.current = new window.maplibregl.Map( {
					container: box.current,
					style: config.style,
					center: start || { lat: 42.5, lng: 12.5 },
					zoom: start ? 15 : 4.6,
					dragRotate: false,
					cooperativeGestures: true,
					locale: {
						'CooperativeGesturesHandler.WindowsHelpText': __( 'Usa Ctrl + rotellina per ingrandire la mappa' ),
						'CooperativeGesturesHandler.MacHelpText': __( 'Usa ⌘ + rotellina per ingrandire la mappa' ),
						'CooperativeGesturesHandler.MobileHelpText': __( 'Usa due dita per spostare la mappa' ),
					},
				} );
				map.current.addControl( new window.maplibregl.NavigationControl( { showCompass: false } ), 'top-right' );
				marker.current = new window.maplibregl.Marker( { draggable: true, color: '#d63638' } );
				marker.current.on( 'dragend', () => save( marker.current.getLngLat() ) );
				map.current.on( 'click', ( e ) => save( e.lngLat ) );

				if ( start ) {
					marker.current.setLngLat( start ).addTo( map.current );
				}
			} ).catch( () => setNotice( __( 'La mappa non si carica: scrivi le coordinate a mano.' ) ) );
		}

		return () => {
			gone = true;
			if ( map.current ) {
				map.current.remove();
				map.current = null;
			}
		};
	}, [] );

	// Il segnaposto segue il valore (ricerca, clic o coordinate scritte a mano).
	useEffect( () => {
		const point = parse( value );

		if ( ! map.current || ! marker.current ) {
			return;
		}
		if ( ! point ) {
			marker.current.remove();
			return;
		}

		marker.current.setLngLat( point ).addTo( map.current );

		if ( ! map.current.getBounds().contains( point ) || map.current.getZoom() < 12 ) {
			map.current.jumpTo( { center: point, zoom: 16 } );
		}
	}, [ value ] );

	const search = () => {
		setBusy( true );
		setNotice( '' );
		setFound( [] );
		apiFetch( { path: '/starter/v1/geocode?q=' + encodeURIComponent( address ) } )
			.then( ( list ) => {
				if ( ! list.length ) {
					setNotice( __( 'Indirizzo non trovato: clicca sulla mappa per mettere il segnaposto.' ) );
					return;
				}
				save( list[ 0 ] );
				setFound( list.length > 1 ? list : [] );
			} )
			.catch( ( e ) => setNotice( e.message || __( 'Ricerca non riuscita: clicca sulla mappa per mettere il segnaposto.' ) ) )
			.finally( () => setBusy( false ) );
	};

	return (
		<div style={ { marginBottom: 16 } }>
			<span className="starter-fields__label">{ label }</span>
			<div style={ { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', margin: '4px 0 8px' } }>
				{ config && <Button variant="secondary" isBusy={ busy } disabled={ busy || String( address || '' ).trim().length < 4 } onClick={ search }>{ __( 'Trova sulla mappa' ) }</Button> }
				<div style={ { flex: '0 1 240px' } }>
					<TextControl aria-label={ __( 'Latitudine, longitudine' ) } placeholder="45.478748,9.194927" value={ value || '' } onChange={ onChange } __nextHasNoMarginBottom />
				</div>
				{ value && <Button variant="tertiary" isDestructive onClick={ () => { setFound( [] ); onChange( '' ); } }>{ __( 'Togli dalla mappa' ) }</Button> }
			</div>
			{ notice && <p role="status" style={ { margin: '0 0 8px' } }>{ notice }</p> }
			{ found.length > 0 && (
				<div style={ { display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 8 } }>
					{ found.map( ( f ) => (
						<Button key={ f.label } size="small" variant={ value === `${ f.lat.toFixed( 6 ) },${ f.lng.toFixed( 6 ) }` ? 'primary' : 'tertiary' } onClick={ () => save( f ) }>{ f.label }</Button>
					) ) }
				</div>
			) }
			{ config && <div ref={ box } style={ { height: 320, borderRadius: 4, overflow: 'hidden', background: '#eee' } } /> }
		</div>
	);
}
