import toString from "../src/toString.js";
import { expect } from "chai";

describe("toString", () => {
  it("should return a string representation of a number", () => {
    expect(toString(42)).to.equal("42");
  });

  it("should return a string representation of a boolean", () => {
    expect(toString(true)).to.equal("true");
    expect(toString(false)).to.equal("false");
  });

  it("should return a string representation of an object", () => {
    expect(toString({ a: 1, b: 2 })).to.equal("[object Object]");
  });

  it("should return a string representation of an array", () => {
    expect(toString([1, 2, 3])).to.equal("1,2,3");
  });

  it("should return a string representation of a function", () => {
    const func = function () {};
    expect(toString(func)).to.equal(func.toString());
  });

  it("should return a string representation of null", () => {
    expect(toString(null)).to.equal("null");
  });

  it("should return a string representation of undefined", () => {
    expect(toString(undefined)).to.equal("undefined");
  });

  it("should return a string representation of a symbol", () => {
    const sym = Symbol("test");
    expect(toString(sym)).to.equal(sym.toString());
  });
});
