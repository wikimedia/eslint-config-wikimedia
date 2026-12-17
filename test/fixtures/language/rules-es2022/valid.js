'use strict';

function load( fn ) {
	// Valid: preserve-caught-error
	try {
		return fn();
	} catch ( err ) {
		throw new Error( 'Failed to load', { cause: err } );
	}
}

module.exports = load;
