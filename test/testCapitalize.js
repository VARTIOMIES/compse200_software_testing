import capitalize from "../src/capitalize.js";
import { expect } from "chai";

describe("capitalize", () => {
  it("should capitalize the first letter of a string", () => {
    expect(capitalize("dress")).to.equal("Dress");
  });

  it("should capitalize the first letter of a string with leading spaces", () => {
    expect(capitalize("   dress")).to.equal("   Dress");
  });

  it("should capitalize the first letter of a string with leading punctuation", () => {
    expect(capitalize("!dress")).to.equal("!Dress");
  });

  it("should capitalize the first letter of a string with leading numbers", () => {
    expect(capitalize("123dress")).to.equal("123Dress");
  });

  it("should capitalize the first letter of a string with leading special characters", () => {
    expect(capitalize("@dress")).to.equal("@Dress");
  });

  it("should return an empty string when given an empty string", () => {
    expect(capitalize("")).to.equal("");
  });

  it("should return the same string when given a string with only one character", () => {
    expect(capitalize("a")).to.equal("A");
  });
});
