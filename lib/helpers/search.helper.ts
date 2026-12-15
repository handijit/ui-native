// Search text folding without Intl or String.prototype.normalize (Hermes ships without full locale
// data): the same keys as the web library's `normalizeSearchTerm`.

/** Letters with a mark, after lower-casing, and what they fold to. */
const FOLD: Readonly<Record<string, string>> = {
  à: "a",
  á: "a",
  â: "a",
  ã: "a",
  ä: "a",
  å: "a",
  ā: "a",
  ç: "c",
  ć: "c",
  č: "c",
  đ: "d",
  è: "e",
  é: "e",
  ê: "e",
  ë: "e",
  ē: "e",
  ğ: "g",
  ì: "i",
  í: "i",
  î: "i",
  ï: "i",
  ī: "i",
  ł: "l",
  ñ: "n",
  ò: "o",
  ó: "o",
  ô: "o",
  õ: "o",
  ö: "o",
  ø: "o",
  ō: "o",
  ş: "s",
  ś: "s",
  š: "s",
  ù: "u",
  ú: "u",
  û: "u",
  ü: "u",
  ū: "u",
  ý: "y",
  ÿ: "y",
  ž: "z",
  æ: "ae",
  ß: "ss",
};

/**
 * A search key: Turkish-aware case folding (İ, I and ı are all "i"), marks dropped ("Şanlıurfa" →
 * "sanliurfa"), spaces collapsed. Two texts match when one key contains the other.
 */
export const normalizeSearchTerm = (value: string): string =>
  Array.from(
    value
      .replace(/[İIı]/g, "i")
      .toLowerCase()
      // Combining marks (U+0300–U+036F) of decomposed text.
      .replace(/[\u0300-\u036f]/g, ""),
    (letter) => FOLD[letter] ?? letter
  )
    .join("")
    .replace(/\s+/g, " ")
    .trim();

/** Whether `needle` occurs in `haystack`, by `normalizeSearchTerm`. */
export const matchesSearch = (haystack: string, needle: string): boolean =>
  normalizeSearchTerm(haystack).includes(normalizeSearchTerm(needle));
