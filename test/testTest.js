const { expect } = require('chai');
function add(a, b) {
  return a + b;
}

describe('add()', function () {
  it('adds two numbers together', function () {
    expect(add(2, 3)).to.equal(5);
  });
});