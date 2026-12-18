import { describe, it, expect } from "vitest";
import { waitForVideoMetadata } from "./waitForVideoMetadata.js";

function createFakeVideo(readyState) {
  const listeners = {};
  return {
    readyState,
    listeners,
    addEventListener(name, handler) {
      listeners[name] = handler;
    },
    removeEventListener(name) {
      delete listeners[name];
    }
  };
}

describe("waitForVideoMetadata", () => {
  it("приключва веднага, ако метаданните са налични", async () => {
    await expect(waitForVideoMetadata(createFakeVideo(1))).resolves.toBeUndefined();
  });

  it("изчаква събитието loadedmetadata", async () => {
    const video = createFakeVideo(0);
    const promise = waitForVideoMetadata(video);
    video.listeners.loadedmetadata();
    await expect(promise).resolves.toBeUndefined();
    expect(Object.keys(video.listeners)).toHaveLength(0);
  });

  it("отхвърля при събитие error", async () => {
    const video = createFakeVideo(0);
    const promise = waitForVideoMetadata(video);
    video.listeners.error();
    await expect(promise).rejects.toThrow("Видеопотокът");
  });
});
