import { expect } from 'chai'

import toInteger from '../src/toInteger.js'
 
describe("toInteger", function () {
    describe("Valid inputs", function () {
        it("(3.2) => 3",function (){
        expect(toInteger(3.2)).to.equal(3);
        });
        it("(Number.MIN_VALUE) => 0",function (){
            expect(toInteger(Number.MIN_VALUE)).to.equal(0);
        });
        it("handles (Infinity) => 1.7976931348623157e+308",function (){
            expect(toInteger(Infinity)).to.equal(1.7976931348623157e+308);
        });
        it("handles string conversion to integer ('3.2') => 3",function (){
            expect(toInteger('3.2')).to.equal(3);
        });
    });
    describe("Invalid input", function () {
        it("handles strings containing nonsense numbers",function () {
            expect(toInteger("1 2")).to.equal(0);
        });
        it("handles strings with no numbers in it", function () {
            expect(toInteger("not an number inside")).to.equal(0);
        });
    })
    
    
});