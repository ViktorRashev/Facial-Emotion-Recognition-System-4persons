import { describe, it, expect } from "vitest";
import { mapCameraOrModelError } from "./errors.js";

describe("mapCameraOrModelError", () => {
  it("превежда отказан достъп до камерата", () => {
    expect(mapCameraOrModelError({ name: "NotAllowedError" })).toContain("отказан");
  });

  it("превежда липсваща камера", () => {
    expect(mapCameraOrModelError({ name: "NotFoundError" })).toContain("Не е открита");
  });

  it("връща собственото съобщение на неизвестна грешка", () => {
    expect(mapCameraOrModelError(new Error("Нещо се обърка"))).toBe("Нещо се обърка");
  });

  it("връща общо съобщение, когато няма информация", () => {
    expect(mapCameraOrModelError(undefined)).toContain("неочаквана грешка");
  });
});
