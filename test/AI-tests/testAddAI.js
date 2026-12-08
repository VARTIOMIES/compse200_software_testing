import { expect } from "chai";
import add from "../../src/add.js";

describe("add() AI Unit Tests", function () {
  // Equivalence Partitioning

  describe("Equivalence Partitioning", function () {
    it("TC_ADD_01: adds two positive numbers", function () {
      expect(add(6, 4)).to.equal(10);
    });

    it("TC_ADD_02: adds two negative numbers", function () {
      expect(add(-6, -4)).to.equal(-10);
    });

    it("TC_ADD_03: adds positive and negative numbers", function () {
      expect(add(6, -4)).to.equal(2);
    });

    it("TC_ADD_04: adds zero to a positive number", function () {
      expect(add(0, 5)).to.equal(5);
    });

    it("TC_ADD_05: adds decimal numbers", function () {
      expect(add(1.5, 2.5)).to.equal(4);
    });
  });

  // Boundary Value Analysis

  describe("Boundary Value Analysis", function () {
    it("TC_ADD_06: adds two zeros", function () {
      expect(add(0, 0)).to.equal(0);
    });

    it("TC_ADD_07: handles smallest positive number", function () {
      expect(add(Number.MIN_VALUE, 0)).to.equal(Number.MIN_VALUE);
    });

    it("TC_ADD_08: handles maximum safe integer", function () {
      expect(add(Number.MAX_SAFE_INTEGER, 0)).to.equal(Number.MAX_SAFE_INTEGER);
    });

    it("TC_ADD_09: handles minimum safe integer", function () {
      expect(add(Number.MIN_SAFE_INTEGER, 0)).to.equal(Number.MIN_SAFE_INTEGER);
    });

    it("TC_ADD_10: handles positive infinity", function () {
      expect(add(Infinity, 5)).to.equal(Infinity);
    });

    it("TC_ADD_11: handles negative infinity", function () {
      expect(add(-Infinity, 5)).to.equal(-Infinity);
    });

    it("TC_ADD_12: handles opposing infinities", function () {
      expect(add(Infinity, -Infinity)).to.be.NaN;
    });
  });
});
