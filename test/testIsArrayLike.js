import { expect } from "chai";

import isArrayLike from "../src/isArrayLike.js";


describe("isArrayLike", function () {
    describe("documented uses", function () {
        it("isArrayLike([1, 2, 3]) => true",function () {
            expect(isArrayLike([1,2,3])).to.equal(true);
        });
        it("isArrayLike(document.body.children) => true", function () {
            globalThis.document = { // Mock a html document
                body: { children: [{ tagName: 'DIV' }, { tagName: 'P' }, { length: 2 }],},
            };
            expect(isArrayLike(document.body.children)).to.equal(true);
        });
        it("isArrayLike('abc') => true", function () {
            expect(isArrayLike("abc")).to.equal(true);
            
        });
        it("isArrayLike(Function) => false", function () {
            expect(isArrayLike(Function)).to.be.false
        });

    });
    it("returns true for empty string", function () {
        expect(isArrayLike("")).to.be.true
    })
    it("return true for empty arrays", function () {
        expect(isArrayLike([])).to.be.true
    })
    it("returns false for null and undefined", function () {
        expect(isArrayLike(null)).to.be.false;
        expect(isArrayLike(undefined)).to.be.false;
    });
});