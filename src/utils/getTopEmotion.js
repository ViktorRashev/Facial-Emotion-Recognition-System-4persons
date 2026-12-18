import { EMOTION_KEYS } from "../constants/emotions.js";

/**
 * Превръща вероятност (0–1) в цял процент.
 * @param {unknown} value
 */
export function toPercent(value) {
  return typeof value === "number" ? Math.round(value * 100) : 0;
}

/**
 * Намира най-вероятното изражение.
 * @param {Record<string, number> | null | undefined} expressions резултат от face-api.js
 * @returns {{ key: string, score: number, percent: number } | null}
 */
export function getTopEmotion(expressions) {
  if (!expressions) {
    return null;
  }

  let key = "neutral";
  let score = -1;

  for (const candidate of EMOTION_KEYS) {
    const value = typeof expressions[candidate] === "number" ? expressions[candidate] : 0;
    if (value > score) {
      score = value;
      key = candidate;
    }
  }

  return { key, score, percent: toPercent(score) };
}
