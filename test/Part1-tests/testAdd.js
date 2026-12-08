import { expect } from "chai";
import add from "../../src/add.js";

describe("add", () => {
  it("should return the sum of two numbers", () => {
    expect(add(2, 3)).to.equal(5);
  });

  it("should return the sum of two negative numbers", () => {
    expect(add(-2, -3)).to.equal(-5);
  });

  it("should return the sum of a positive and a negative number", () => {
    expect(add(2, -3)).to.equal(-1);
  });

  it("should return the sum of two decimal numbers", () => {
    expect(add(2.5, 3.1)).to.be.closeTo(5.6, 0.0001);
  });

  it("should return the sum of two large numbers", () => {
    expect(add(1e10, 1e10)).to.equal(2e10);
  });

  it("should return the sum of two very small numbers", () => {
    expect(add(1e-10, 1e-10)).to.equal(2e-10);
  });

  it("should return the sum of two numbers when one is zero", () => {
    expect(add(0, 5)).to.equal(5);
    expect(add(5, 0)).to.equal(5);
  });

  it("should return the sum of two numbers when both are zero", () => {
    expect(add(0, 0)).to.equal(0);
  });

  it("should return NaN when one of the inputs is not a number", () => {
    expect(add(2, "3")).to.be.NaN;
    expect(add("2", 3)).to.be.NaN;
    expect(add("2", "3")).to.be.NaN;
  });
});
