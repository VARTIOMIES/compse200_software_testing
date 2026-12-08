import { expect } from "chai";
import isEmpty from "../src/isEmpty.js";

describe("isEmpty", () => {
  describe("Valid inputs", () => {
    it("should return true for an empty string", () => {
      expect(isEmpty("")).to.be.true;
    });

    it("should return true for an empty object", () => {
      expect(isEmpty({})).to.be.true;
    });

    it("should return true for null", () => {
      expect(isEmpty(null)).to.be.true;
    });

    it("should return true for an empty array", () => {
      expect(isEmpty([])).to.be.true;
    });

    it("should return true for undefined", () => {
      expect(isEmpty(undefined)).to.be.true;
    });

    it("should return true for boolean)", () => {
      expect(isEmpty(true)).to.be.true;
      expect(isEmpty(false)).to.be.true;
    });

    it("should return true for a number", () => {
      expect(isEmpty(0)).to.be.true;
      expect(isEmpty(42)).to.be.true;
    });

    it("should return true for a map", () => {
      expect(isEmpty(new Map())).to.be.true;
    });
  });

  descbribe("Invalid inputs", () => {
    it("should return false for a non-empty array", () => {
      expect(isEmpty(["dress", "shirt", "pants"])).to.be.false;
    });

    it("should return false for a non-empty string", () => {
      expect(isEmpty("dress")).to.be.false;
    });

    it("should return false for a non-empty object", () => {
      expect(isEmpty({ a: "dress" })).to.be.false;
    });
  });
});
