const keyboardMashPattern = /(?:asdf|qwer|zxcv|hjkl|poiuy|mnbvc|test){2,}|(?:asdfgh|qwerty|zxcvbn|abcdefghijkl)/i;

/**
 * Rejects common spam patterns without requiring a particular language or
 * sentence structure from legitimate inquiries.
 */
export function isMeaningfulContactMessage(value: string): boolean {
  const compact = value.normalize("NFKC").replace(/[\s\p{P}\p{S}_]/gu, "");
  const meaningfulCharacters = Array.from(compact).filter((character) => /[\p{L}\p{N}]/u.test(character));

  if (meaningfulCharacters.length < 10) return false;

  const normalized = meaningfulCharacters.join("").toLowerCase();
  if (/(.)\1{4,}/u.test(normalized)) return false;
  if (/(.{1,4})\1{3,}/u.test(normalized)) return false;
  if (keyboardMashPattern.test(normalized)) return false;

  return new Set(meaningfulCharacters).size >= 4;
}
