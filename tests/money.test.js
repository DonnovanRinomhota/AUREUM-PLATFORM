/* Money display must be exact: no rounding to whole dollars, no "K" abbreviations. Run: node tests/money.test.js */
const assert = require('assert'), M = require('../money.js');
let n = 0; const eq = (a, b) => { assert.strictEqual(a, b); n++; };
eq(M.exact(128.5, '$'), '$128.50');            // the figure that once showed as $129 on the bar
eq(M.exact(0, '$'), '$0.00');
eq(M.exact(0.1 + 0.2, '$'), '$0.30');
eq(M.exact(1234.5, '$'), '$1,234.50');
eq(M.exact(1000000, ''), '1,000,000.00');
eq(M.exact(12345.67, '$'), '$12,345.67');
eq(M.exact(99.995, '$'), '$100.00');
eq(M.exact(1.005, '$'), '$1.01');              // cents are rounded half up, never to the dollar
eq(M.exact(-5, '$'), '$-5.00');
eq(M.exact(-0.001, '$'), '$0.00');             // no "-0.00"
eq(M.exact(null, '$'), '$0.00'); eq(M.exact(undefined, '$'), '$0.00'); eq(M.exact('abc', '$'), '$0.00');
// every amount of cents up to $50 reads back exactly
for(let c = 0; c <= 5000; c++){ const s = M.exact(c / 100, ''); assert.strictEqual(Math.round(parseFloat(s.replace(/,/g, '')) * 100), c); n++; }
// no two slices share a colour, however many there are
const seen = new Set(); for(let c = 0; c < 80; c++){ const col = M.chartColor(c); assert.ok(!seen.has(col), 'repeated colour at ' + c); seen.add(col); n++; }
assert.notStrictEqual(M.chartColor(5), 'var(--sage-dim)'); n++;
console.log('money.test.js: ' + n + ' checks passed');
