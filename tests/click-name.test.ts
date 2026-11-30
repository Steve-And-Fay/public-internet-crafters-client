import { describe, expect, it } from "vitest";
import { structuralClickName } from "../src/contracts/click-name.js";

describe("structural click names", () => {
  it("prefers the tag, then the element id, then the ancestor id", () => {
    expect(structuralClickName({ tag: "cta", id: "a", ancestorId: "b" })).toBe("cta");
    expect(structuralClickName({ id: "a", ancestorId: "b" })).toBe("id:a");
    expect(structuralClickName({ ancestorId: "b" })).toBe("in:b");
    expect(structuralClickName({})).toBeUndefined();
  });

  it.each([
    "",
    ":r1:",
    "x:",
    "radix-12",
    "headlessui-menu-3",
    "react-aria123",
    ":rb",
    "order-12345",
    "a".repeat(65),
    "jane@example",
  ])("skips the id %j and moves to the next rule", (id) => {
    expect(structuralClickName({ id, ancestorId: "main-nav" })).toBe("in:main-nav");
    expect(structuralClickName({ id, ancestorId: id })).toBeUndefined();
  });

  it("allows short digit runs and sanitizes the final label", () => {
    expect(structuralClickName({ id: "step-1234" })).toBe("id:step-1234");
    expect(structuralClickName({ id: "a b/c" })).toBe("id:abc");
  });
});
