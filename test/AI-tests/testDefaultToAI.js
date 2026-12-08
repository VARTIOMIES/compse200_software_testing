import { expect } from "chai";
import defaultTo from "../../src/defaultTo.js";

describe("defaultTo() AI Unit Tests", function () {
  // Equivalence Partitioning

  describe("Equivalence Partitioning", function () {
    it("TC_DEF_01: returns positive number", function () {
      expect(defaultTo(5, 10)).to.equal(5);
    });

    it("TC_DEF_02: returns negative number", function () {
      expect(defaultTo(-5, 10)).to.equal(-5);
    });

    it("TC_DEF_03: returns zero instead of default", function () {
      expect(defaultTo(0, 10)).to.equal(0);
    });

    it("TC_DEF_04: returns default for null", function () {
      expect(defaultTo(null, 10)).to.equal(10);
    });

    it("TC_DEF_05: returns default for undefined", function () {
      expect(defaultTo(undefined, 10)).to.equal(10);
    });

    it("TC_DEF_06: returns default for NaN", function () {
      expect(defaultTo(NaN, 10)).to.equal(10);
    });

    it("TC_DEF_07: preserves empty string", function () {
      expect(defaultTo("", "default")).to.equal("");
    });

    it("TC_DEF_08: preserves false", function () {
      expect(defaultTo(false, true)).to.equal(false);
    });

    it("TC_DEF_09: preserves valid string", function () {
      expect(defaultTo("hello", "default")).to.equal("hello");
    });

    it("TC_DEF_10: preserves object reference", function () {
      const obj = { name: "test" };

      expect(defaultTo(obj, 10)).to.equal(obj);
    });
  });

  // Boundary Value Analysis

  describe("Boundary Value Analysis", function () {
    it("TC_DEF_11: distinguishes null from zero", function () {
      expect(defaultTo(null, 10)).to.equal(10);
      expect(defaultTo(0, 10)).to.equal(0);
    });

    it("TC_DEF_12: distinguishes undefined from empty string", function () {
      expect(defaultTo(undefined, "default")).to.equal("default");

      expect(defaultTo("", "default")).to.equal("");
    });

    it("TC_DEF_13: distinguishes NaN from valid number", function () {
      expect(defaultTo(NaN, 10)).to.equal(10);
      expect(defaultTo(5, 10)).to.equal(5);
    });

    it("TC_DEF_14: preserves false but replaces null", function () {
      expect(defaultTo(false, true)).to.equal(false);
      expect(defaultTo(null, true)).to.equal(true);
    });
  });
});
