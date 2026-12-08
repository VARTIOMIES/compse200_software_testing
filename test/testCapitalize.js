import { Capitalize } from "../src/capitalize";
import { expect } from "chai";

describe("Capitalize", () => {
  it("should capitalize the first letter of a string", () => {
    expect(Capitalize("dress")).to.equal("Dress");
  });

  it("should capitalize the first letter of a string with leading spaces", () => {
    expect(Capitalize("   dress")).to.equal("   Dress");
  });

  it("should capitalize the first letter of a string with leading punctuation", () => {
    expect(Capitalize("!dress")).to.equal("!Dress");
  });

  it("should capitalize the first letter of a string with leading numbers", () => {
    expect(Capitalize("123dress")).to.equal("123Dress");
  });

  it("should capitalize the first letter of a string with leading special characters", () => {
    expect(Capitalize("@dress")).to.equal("@Dress");
  });

  it("should return an empty string when given an empty string", () => {
    expect(Capitalize("")).to.equal("");
  });

  it("should return the same string when given a string with only one character", () => {
    expect(Capitalize("a")).to.equal("A");
  });
});
