import { describe, it, expect } from "vitest";
import { isAllowedImage } from "./imageFile.js";

describe("isAllowedImage", () => {
  it("приема JPG, PNG и WebP", () => {
    expect(isAllowedImage({ type: "image/jpeg" })).toBe(true);
    expect(isAllowedImage({ type: "image/png" })).toBe(true);
    expect(isAllowedImage({ type: "image/webp" })).toBe(true);
  });

  it("отхвърля други формати", () => {
    expect(isAllowedImage({ type: "image/gif" })).toBe(false);
    expect(isAllowedImage({ type: "application/pdf" })).toBe(false);
  });

  it("отхвърля липсващ файл", () => {
    expect(isAllowedImage(null)).toBe(false);
    expect(isAllowedImage(undefined)).toBe(false);
  });
});
