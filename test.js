// Run with node test.js. Load the browser script without changing its globals.
var assert = require('assert');
var fs = require('fs');
var vm = require('vm');
var geohash = {};
vm.runInNewContext(fs.readFileSync(__dirname + '/geohash.js', 'utf8'), geohash);

var adjacent = geohash.calculateAdjacent;
assert.strictEqual(adjacent('ezzz', 'right'), 'spbp');
assert.strictEqual(adjacent('z', 'right'), 'b');
assert.strictEqual(adjacent('b', 'left'), 'z');
assert.strictEqual(adjacent('zz', 'right'), 'bp');
assert.strictEqual(adjacent('bp', 'left'), 'zz');
