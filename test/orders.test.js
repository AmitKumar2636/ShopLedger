var assert = require('node:assert/strict');
var test = require('node:test');

var orders = require('../lib/orders');

test('cancelling an order returns its line quantities to physical stock', function () {
  var db = {
    products: [{ id: 7, stock: 8, reserved: 3 }],
    orders: [{
      id: 1001,
      status: 'completed',
      items: [{ id: 7, qty: 2 }],
      paymentMode: 'cash'
    }]
  };

  var result = orders.cancel(db, 1001);

  assert.equal(result.ok, true);
  assert.equal(db.products[0].stock, 10);
  assert.equal(db.products[0].reserved, 3);
});
