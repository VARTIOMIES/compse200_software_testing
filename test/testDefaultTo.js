import { expect } from "chai";

import defaultTo from '../src/defaultTo.js'

describe("defaultTo", function () {
    it("(1,10) => 1", function () {
        expect(defaultTo(1, 10)).to.equal(1)
    });
    it("(undefined,10) => 10",function () {
        expect(defaultTo(undefined,10)).to.equal(10)
    });

    it("returns undefined when input is (undefined,undefined)",function (){
        expect(()=>defaultTo(undefined,undefined)).to.equal(undefined)
    });
})