import { describe, it, expect } from "vitest";
import { totals, filterProducts } from "./catalog";
describe("Demo cart rules", () => {
  it("includes 19% VAT in the gross product total", () => {
    const t = totals([{ id: "7601450", quantity: 1 }], "");
    expect(t.total).toBe(189.9);
    expect(t.vat).toBe(30.32);
  });
  it("applies WERKSTATT10 as a 10 percent discount", () => {
    const t = totals([{ id: "7601450", quantity: 2 }], "WERKSTATT10");
    expect(t.discount).toBe(37.98);
    expect(t.total).toBe(341.82);
  });
  it("does not apply unknown promo codes", () => {
    expect(totals([{ id: "7601450", quantity: 1 }], "OTHER").discount).toBe(0);
  });
  it("combines category, DIN and series filters", () => {
    expect(filterProducts("Drehmoment", "DIN EN ISO 6789", "blue").map((p) => p.id)).toEqual([
      "7601450",
    ]);
    expect(filterProducts("Drehmoment", "DIN 3113", "blue")).toEqual([]);
  });
});
