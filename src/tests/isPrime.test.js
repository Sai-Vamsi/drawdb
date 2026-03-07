import { describe, it, expect } from "vitest";
import { isPrime } from "../data/datatypes";

describe("isPrime", () => {
  it("returns false for numbers less than 2", () => {
    expect(isPrime(0)).toBe(false);
    expect(isPrime(1)).toBe(false);
    expect(isPrime(-1)).toBe(false);
    expect(isPrime(-7)).toBe(false);
  });

  it("returns true for 2 (smallest prime)", () => {
    expect(isPrime(2)).toBe(true);
  });

  it("returns true for small primes", () => {
    expect(isPrime(3)).toBe(true);
    expect(isPrime(5)).toBe(true);
    expect(isPrime(7)).toBe(true);
    expect(isPrime(11)).toBe(true);
    expect(isPrime(13)).toBe(true);
  });

  it("returns false for non-prime numbers", () => {
    expect(isPrime(4)).toBe(false);
    expect(isPrime(6)).toBe(false);
    expect(isPrime(8)).toBe(false);
    expect(isPrime(9)).toBe(false);
    expect(isPrime(10)).toBe(false);
    expect(isPrime(15)).toBe(false);
  });

  it("returns true for larger primes", () => {
    expect(isPrime(97)).toBe(true);
    expect(isPrime(101)).toBe(true);
    expect(isPrime(997)).toBe(true);
  });

  it("returns false for larger non-primes", () => {
    expect(isPrime(100)).toBe(false);
    expect(isPrime(1000)).toBe(false);
  });
});
