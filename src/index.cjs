'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	lookupEcommerceRegistration: { path: "/rest/ecommerce_registration", method: "POST" },
};

/** 통신판매업 신고 조회 */
function lookupEcommerceRegistration(input, options) {
	return request(OPS.lookupEcommerceRegistration, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		lookupEcommerceRegistration: bind(lookupEcommerceRegistration),
	};
}

module.exports = lookupEcommerceRegistration;
module.exports.default = lookupEcommerceRegistration;
Object.assign(module.exports, { lookupEcommerceRegistration, createClient, ApickError });
