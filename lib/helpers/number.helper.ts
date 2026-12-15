import { groupThousands } from "./money.helper";

/**
 * A number for display (TASARIM §9): dot thousands, a decimal comma, at most `maxFractionDigits`
 * decimals without trailing zeros: `23.4` → "23,4", `15` → "15", `33.333` → "33,3".
 */
export const formatDecimal = (value: number, maxFractionDigits = 1): string => {
  const scale = 10 ** maxFractionDigits;
  const scaled = Math.round(Math.abs(value) * scale);
  const whole = groupThousands(String(Math.floor(scaled / scale)));
  const fraction = String(scaled % scale)
    .padStart(maxFractionDigits, "0")
    .replace(/0+$/, "");
  const sign = value < 0 && scaled !== 0 ? "-" : "";
  return fraction === "" ? `${sign}${whole}` : `${sign}${whole},${fraction}`;
};
