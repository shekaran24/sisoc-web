import { describe, expect, it } from "vitest";

import { quickLinks } from "@/lib/site-data";

describe("Quick Links", () => {
  it("leaves Product Design out of the quick links", () => {
    expect(quickLinks.map((link) => link.to)).not.toContain("/product-design");
  });

  it("lists the same pages in the footer and the floating quick links", () => {
    expect(quickLinks.map((link) => link.to)).toEqual([
      "/",
      "/what-we-do",
      "/industries",
      "/about",
      "/careers",
      "/contact",
    ]);
  });
});
