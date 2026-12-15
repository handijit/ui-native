// Turkish money text without Intl (Hermes ships without full locale data): "1.234,56".

/** The result of reading a money text: `accepted: false` means the keystroke is refused. */
export type ParsedMoney =
  { accepted: true; value: number | null } | { accepted: false };

const REFUSED: ParsedMoney = { accepted: false };
const EMPTY: ParsedMoney = { accepted: true, value: null };

/** "1234567" → "1.234.567". */
export const groupThousands = (digits: string): string =>
  digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const split = (
  minor: number,
  minorDigits: number
): { sign: string; whole: string; fraction: string } => {
  const scale = 10 ** minorDigits;
  const abs = Math.abs(minor);
  return {
    sign: minor < 0 ? "-" : "",
    whole: String(Math.floor(abs / scale)),
    fraction: String(abs % scale).padStart(minorDigits, "0"),
  };
};

/** A minor-unit integer as grouped text: `123456` → "1.234,56". */
export const formatKurus = (minor: number, minorDigits = 2): string => {
  const { sign, whole, fraction } = split(minor, minorDigits);
  const grouped = groupThousands(whole);
  return minorDigits > 0
    ? `${sign}${grouped},${fraction}`
    : `${sign}${grouped}`;
};

/** The typographic minus (U+2212), as wide as a digit, as the web `Price` writes it. */
const MINUS = "\u2212";

/**
 * An amount for display (TASARIM §9): two decimals, dot thousands, the currency after a space:
 * `123456` → "1.234,56 TL", `-5` → "−0,05 TL". A fractional input is rounded to whole kuruş.
 */
export const formatPrice = (kurus: number, currency = "TL"): string => {
  const minor = Math.round(kurus);
  return `${minor < 0 ? MINUS : ""}${formatKurus(Math.abs(minor))} ${currency}`;
};

/** A minor-unit integer as plain editing text: `123450` → "1234,50". */
export const formatKurusPlain = (minor: number, minorDigits = 2): string => {
  const { sign, whole, fraction } = split(minor, minorDigits);
  return minorDigits > 0 ? `${sign}${whole},${fraction}` : `${sign}${whole}`;
};

const toMinor = (
  whole: string,
  fraction: string,
  minorDigits: number,
  isNegative: boolean
): ParsedMoney => {
  if (fraction.length > minorDigits) return REFUSED;
  const value =
    Number(whole || "0") * 10 ** minorDigits +
    Number(fraction.padEnd(minorDigits, "0") || "0");
  if (!Number.isSafeInteger(value)) return REFUSED;
  return { accepted: true, value: isNegative && value !== 0 ? -value : value };
};

const GROUPED = /^\d{1,3}(\.\d{3})+$/;
const GROUPING_IN_PROGRESS = /^\d{1,3}(\.\d{3})*\.\d{0,3}$/;

/**
 * Reads a money text as a minor-unit integer, by the data contract's grammar: the comma is the
 * decimal point; with a comma, dots only group by three; without one, "1.250" is a thousand two
 * hundred and fifty while "12.5" and "0.25" are decimals (the dot key of a number pad). Spaces,
 * "TL" and "₺" around the number are dropped, so a pasted "1.234,56 TL" reads.
 *
 * `value: null` is an empty text or a number still being typed ("-", "1.250."); a text that can
 * never become a number (a letter, a decimal too many, a minus when `allowNegative` is false, past
 * the safe integers) is refused.
 */
export const parseMoney = (
  text: string,
  minorDigits = 2,
  allowNegative = false
): ParsedMoney => {
  let body = text
    .replace(/\s+/g, "")
    .replace(/^(₺|TL)/i, "")
    .replace(/(₺|TL)$/i, "");
  const isNegative = body.startsWith("-");
  if (isNegative && !allowNegative) return REFUSED;
  body = body.replace(/^[-+]/, "");
  if (body === "") return EMPTY;
  if (!/^[\d.,]+$/.test(body)) return REFUSED;

  const commaParts = body.split(",");
  if (commaParts.length > 2) return REFUSED;
  if (commaParts.length === 2) {
    const [whole = "", fraction = ""] = commaParts;
    if (fraction.includes(".")) return REFUSED;
    if (whole.includes(".") && !GROUPED.test(whole)) return REFUSED;
    if (whole === "" && fraction === "") return EMPTY;
    return toMinor(whole.replace(/\./g, ""), fraction, minorDigits, isNegative);
  }

  if (!body.includes(".")) return toMinor(body, "", minorDigits, isNegative);
  if (GROUPED.test(body) && !body.startsWith("0")) {
    return toMinor(body.replace(/\./g, ""), "", minorDigits, isNegative);
  }
  const dotParts = body.split(".");
  if (dotParts.length === 2) {
    const [whole = "", fraction = ""] = dotParts;
    if (whole === "" && fraction === "") return EMPTY;
    return toMinor(whole, fraction, minorDigits, isNegative);
  }
  return GROUPING_IN_PROGRESS.test(body) ? EMPTY : REFUSED;
};
