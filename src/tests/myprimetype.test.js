import { describe, it, expect } from "vitest";
import { defaultTypes } from "../data/datatypes";

describe("MYPRIMETYPE datatype", () => {
  const myprime = defaultTypes["MYPRIMETYPE"];

  it("exists in defaultTypes", () => {
    expect(myprime).toBeTruthy();
    expect(myprime.type).toBe("MYPRIMETYPE");
  });

  it("has the correct properties", () => {
    expect(myprime.hasCheck).toBe(true);
    expect(myprime.isSized).toBe(false);
    expect(myprime.hasPrecision).toBe(false);
    expect(myprime.canIncrement).toBe(false);
  });

  it("accepts prime numbers as default", () => {
    expect(myprime.checkDefault({ default: "2" })).toBe(true);
    expect(myprime.checkDefault({ default: "3" })).toBe(true);
    expect(myprime.checkDefault({ default: "5" })).toBe(true);
    expect(myprime.checkDefault({ default: "7" })).toBe(true);
    expect(myprime.checkDefault({ default: "11" })).toBe(true);
    expect(myprime.checkDefault({ default: "97" })).toBe(true);
    expect(myprime.checkDefault({ default: "997" })).toBe(true);
  });

  it("rejects non-prime numbers as default", () => {
    expect(myprime.checkDefault({ default: "0" })).toBe(false);
    expect(myprime.checkDefault({ default: "1" })).toBe(false);
    expect(myprime.checkDefault({ default: "4" })).toBe(false);
    expect(myprime.checkDefault({ default: "6" })).toBe(false);
    expect(myprime.checkDefault({ default: "9" })).toBe(false);
    expect(myprime.checkDefault({ default: "100" })).toBe(false);
  });

  it("rejects negative numbers", () => {
    expect(myprime.checkDefault({ default: "-3" })).toBe(false);
    expect(myprime.checkDefault({ default: "-7" })).toBe(false);
  });

  it("rejects non-integer input", () => {
    expect(myprime.checkDefault({ default: "abc" })).toBe(false);
    expect(myprime.checkDefault({ default: "3.5" })).toBe(false);
    expect(myprime.checkDefault({ default: "" })).toBe(false);
  });
});
