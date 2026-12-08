import { expect } from "chai";

import toNumber from "../src/toNumber.js";

describe("toNumber",function () {
    describe("Valid input", function () {
        it("doesn't affect valid decimal numbers", function () {
        expect(toNumber(3.2)).to.equal(3.2);
        });
        it("handles Number.MIN_VALUE", function () {
            expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324);
        });
        it("handles Infinity", function () {
            expect(toNumber(Infinity)).to.equal(Infinity);
        });
        it("handles string conversion", function () {
            expect(toNumber('3.2')).to.equal(3.2);
        });
    });
    describe("Invalid input", function () {
        it("A string not containing a number", function () {
            expect(toNumber("not a number")).to.be.NaN;
        })

    });
    
});