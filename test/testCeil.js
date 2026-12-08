import { expect } from 'chai';

import ceil from '../src/ceil.js'


describe("ceil", function () {
    it("rounds to next integer by default with decimals", function (){
        expect(ceil(101.1274129)).to.equal(102);
    });
    it("(6.004,2) => 6.01",function(){
        expect(ceil(6.004,2)).to.equal(6.01);
    });
    it("(6040,-2) => 6100",function(){
        expect(ceil(6040,-2)).to.equal(6100);
    });
    describe("handles negative values", function () {
        it("(-1.1) => -1", function () {
            expect(ceil(-1.1)).to.equal(-1);
        });
        it("(-67.69) => -67", function () {
            expect(ceil(-67.69)).to.equal(-67);
        });

    });
    it("handles large values", function () {
        expect(ceil(9999999999999999999999999999.99999999999,0)).to.equal(10000000000000000000000000000);
    });
    
});