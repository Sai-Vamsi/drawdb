import { describe, it, expect } from "vitest";
import { computeMaxDepth } from "../utils/computeMaxDepth";

describe("computeMaxDepth", () => {
  it("returns 0 for empty tables", () => {
    expect(computeMaxDepth([], [])).toBe(0);
  });

  it("returns 0 for tables with no relationships", () => {
    const tables = [{ id: "a" }, { id: "b" }];
    expect(computeMaxDepth(tables, [])).toBe(0);
  });

  it("returns 1 for a single relationship A -> B", () => {
    const tables = [{ id: "a" }, { id: "b" }];
    const rels = [{ startTableId: "a", endTableId: "b" }];
    expect(computeMaxDepth(tables, rels)).toBe(1);
  });

  it("returns 2 for a chain A -> B -> C", () => {
    const tables = [{ id: "a" }, { id: "b" }, { id: "c" }];
    const rels = [
      { startTableId: "a", endTableId: "b" },
      { startTableId: "b", endTableId: "c" },
    ];
    expect(computeMaxDepth(tables, rels)).toBe(2);
  });

  it("returns 3 for a chain A -> B -> C -> D", () => {
    const tables = [{ id: "a" }, { id: "b" }, { id: "c" }, { id: "d" }];
    const rels = [
      { startTableId: "a", endTableId: "b" },
      { startTableId: "b", endTableId: "c" },
      { startTableId: "c", endTableId: "d" },
    ];
    expect(computeMaxDepth(tables, rels)).toBe(3);
  });

  it("handles branching (A -> B, A -> C) correctly", () => {
    const tables = [{ id: "a" }, { id: "b" }, { id: "c" }];
    const rels = [
      { startTableId: "a", endTableId: "b" },
      { startTableId: "a", endTableId: "c" },
    ];
    expect(computeMaxDepth(tables, rels)).toBe(1);
  });

  it("handles circular references without infinite loop", () => {
    const tables = [{ id: "a" }, { id: "b" }];
    const rels = [
      { startTableId: "a", endTableId: "b" },
      { startTableId: "b", endTableId: "a" },
    ];
    const result = computeMaxDepth(tables, rels);
    expect(result).toBeGreaterThanOrEqual(0);
    expect(result).toBeLessThanOrEqual(2);
  });

  it("picks the longest path among disconnected components", () => {
    const tables = [
      { id: "a" },
      { id: "b" },
      { id: "c" },
      { id: "d" },
      { id: "e" },
    ];
    const rels = [
      { startTableId: "a", endTableId: "b" },
      { startTableId: "c", endTableId: "d" },
      { startTableId: "d", endTableId: "e" },
    ];
    expect(computeMaxDepth(tables, rels)).toBe(2);
  });
});
