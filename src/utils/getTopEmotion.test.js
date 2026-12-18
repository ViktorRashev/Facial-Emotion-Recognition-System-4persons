import { describe, it, expect } from "vitest";
import { getTopEmotion, toPercent } from "./getTopEmotion.js";

describe("toPercent", () => {
  it("закръгля вероятността до цял процент", () => {
    expect(toPercent(0.876)).toBe(88);
    expect(toPercent(0)).toBe(0);
  });

  it("връща 0 за невалидна стойност", () => {
    expect(toPercent(undefined)).toBe(0);
    expect(toPercent("0.5")).toBe(0);
  });
});

describe("getTopEmotion", () => {
  it("връща null без резултат", () => {
    expect(getTopEmotion(null)).toBeNull();
  });

  it("избира изражението с най-висока вероятност", () => {
    const top = getTopEmotion({ happy: 0.1, sad: 0.05, angry: 0.02, surprised: 0.03, neutral: 0.7, fearful: 0.05, disgusted: 0.05 });
    expect(top.key).toBe("neutral");
    expect(top.percent).toBe(70);
  });

  it("игнорира липсващи ключове", () => {
    const top = getTopEmotion({ happy: 0.9 });
    expect(top.key).toBe("happy");
    expect(top.percent).toBe(90);
  });
});
