const channel = (value: number): number => {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string): number => {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!match?.[1]) {
    throw new TypeError(`Expected a #rrggbb colour, got "${hex}"`);
  }
  const n = Number.parseInt(match[1], 16);
  return (
    0.2126 * channel((n >> 16) & 255) +
    0.7152 * channel((n >> 8) & 255) +
    0.0722 * channel(n & 255)
  );
};

/** The WCAG 2.x contrast ratio of two #rrggbb colours, rounded to two decimals. */
export const contrast = (first: string, second: string): number => {
  const [light, dark] = [luminance(first), luminance(second)].sort(
    (a, b) => b - a
  ) as [number, number];
  return Math.round(((light + 0.05) / (dark + 0.05)) * 100) / 100;
};

const HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

/**
 * A colour that arrives as data (an API's `#rrggbb`), normalised to lowercase `#rrggbb`; `#rgb` is
 * expanded. Anything else, a name or `rgb()` included, is `undefined`: no colour is guessed.
 */
export const parseHexColor = (value: unknown): string | undefined => {
  if (typeof value !== "string") return undefined;
  const match = HEX_COLOR.exec(value.trim());
  if (!match?.[1]) return undefined;
  const digits = match[1].toLowerCase();
  return digits.length === 3
    ? `#${digits.replace(/./g, (d) => d + d)}`
    : `#${digits}`;
};

/**
 * The candidate whose colour reads best on `background`, when it reaches `minimum` (WCAG AA text,
 * 4.5:1, by default); `undefined` when none does. The first candidate wins a tie.
 */
export const readableOn = <K extends string>(
  background: string,
  candidates: ReadonlyArray<readonly [K, string]>,
  minimum = 4.5
): K | undefined => {
  let best: { key: K; ratio: number } | undefined;
  for (const [key, value] of candidates) {
    const ratio = contrast(background, value);
    if (!best || ratio > best.ratio) best = { key, ratio };
  }
  return best && best.ratio >= minimum ? best.key : undefined;
};
