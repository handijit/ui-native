const SHORT_DATE = /^(\d{2})\.(\d{2})\.(\d{4})$/;
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

const daysInMonth = (year: number, month: number): number =>
  month === 2
    ? (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
      ? 29
      : 28
    : [4, 6, 9, 11].includes(month)
      ? 30
      : 31;

const isCalendarDay = (year: number, month: number, day: number): boolean =>
  year >= 1 &&
  month >= 1 &&
  month <= 12 &&
  day >= 1 &&
  day <= daysInMonth(year, month);

/**
 * The digits of a date being typed with its dots put in (GG.AA.YYYY): "1612" → "16.12",
 * "16122026" → "16.12.2026". Anything but a digit is dropped and at most 8 digits are kept, so a
 * deleted dot comes back and a pasted "16/12/2026" reads the same.
 */
export const maskShortDate = (text: string): string => {
  const digits = text.replace(/\D/g, "").slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)]
    .filter((part) => part !== "")
    .join(".");
};

/**
 * A typed "GG.AA.YYYY" as an ISO day ("2026-12-16"); `null` for text that is not complete or not a
 * real calendar day ("31.02.2026", "29.02.2025", "00.01.2026").
 */
export const parseShortDate = (text: string): string | null => {
  const match = SHORT_DATE.exec(text.trim());
  if (!match) return null;
  const [day, month, year] = match.slice(1, 4) as [string, string, string];
  return isCalendarDay(Number(year), Number(month), Number(day))
    ? `${year}-${month}-${day}`
    : null;
};

/** An ISO day ("2026-12-16") as "16.12.2026" (TASARIM §9). */
export const formatShortDate = (iso: string): string => {
  // No match reads as year 0, which no calendar day has.
  const [year, month, day] = (ISO_DATE.exec(iso)?.slice(1, 4) ?? [
    "0",
    "0",
    "0",
  ]) as [string, string, string];
  if (!isCalendarDay(Number(year), Number(month), Number(day))) {
    throw new RangeError(
      `formatShortDate: expected an ISO calendar day like "2026-12-16", received "${iso}"`
    );
  }
  return `${day}.${month}.${year}`;
};
