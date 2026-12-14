'use strict';

function load( fn ) {
	try {
		return fn();
	} catch ( err ) {
		// eslint-disable-next-line preserve-caught-error
		throw new Error( 'Failed to load' );
	}
}

module.exports = load;
