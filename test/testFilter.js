import { expect } from "chai";

import filter from "../src/filter.js"

const SAMPLE_USERS = [
    { 'user': 'barney', 'active': true },
    { 'user': 'fred',   'active': false }
]

describe("filter", function () {
    describe("", function () {
        it("filters out by booleans", function () {
            expect(filter(SAMPLE_USERS, ({active}) => active)).to.deep.include({ 'user': 'barney', 'active': true })
        });
        it("keeps elements that match the predicate", function () {
            const evens = filter([1, 2, 3, 4, 5, 6], (n) => n % 2 === 0);
            expect(evens).to.deep.equal([2, 4, 6]);
        });
        it("returns an empty array when no elements match", function () {
            const result = filter([1, 2, 3], (n) => n > 100);
            expect(result).to.deep.equal([[]]);
        });
        it("handles null or undefined arrays", function () {
            expect(filter(null, () => true)).to.deep.equal([[]]);
            expect(filter(undefined, () => true)).to.deep.equal([[]]);
        });
        it("doesn't modify the original array"), function () {
            const original_array = [1,2,3]
            const copy_of_array = [...original_array] // Copies the arrays items to a new array
            filter(original_array,(x) => x === 2);
            expect(original_array).to.deep.equal(copy_of_array)
        }

    })

    describe("", function () {
        it("", function () {
            expect()
        })
    })
    it("",function () {

    })
})