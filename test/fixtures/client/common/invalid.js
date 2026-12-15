( function () {
	// eslint-disable-next-line no-alert
	window.alert( name );

	// eslint-disable-next-line no-console
	console.log( name );

	// eslint-disable-next-line no-implied-eval
	setTimeout( name + '();' );

	// eslint-disable-next-line unicorn/no-invalid-remove-event-listener
	window.removeEventListener( 'click', function () {} );

	// eslint-disable-next-line unicorn/no-incorrect-query-selector
	if ( document.querySelectorAll( '.foo' ) ) {
		window.addEventListener( 'click', function ( event ) {
			setTimeout( function () {
				// eslint-disable-next-line unicorn/no-late-current-target-access
				event.currentTarget.blur();
			} );
		} );
	}
}() );
