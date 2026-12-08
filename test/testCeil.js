import { expect } from 'chai';

import ceil from '../src/ceil.js'


describe("Ceiling unit test", function () {
    it("rounds to next integer by default with decimals", function (){
        expect(ceil(101.1274129)).to.equal(102);
    });
});