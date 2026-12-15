import {
  formatKurus,
  formatKurusPlain,
  groupThousands,
  parseMoney,
} from "../lib/helpers/money.helper";

const value = (text: string, minorDigits?: number, allowNegative?: boolean) => {
  const parsed = parseMoney(text, minorDigits, allowNegative);
  return parsed.accepted ? parsed.value : "refused";
};

describe("formatKurus", () => {
  it.each([
    [0, "0,00"],
    [5, "0,05"],
    [123456, "1.234,56"],
    [100000000, "1.000.000,00"],
    [-123450, "-1.234,50"],
  ])("writes %d as %s", (kurus, text) => {
    expect(formatKurus(kurus)).toBe(text);
  });

  it("writes a currency without decimals", () => {
    expect(formatKurus(1234567, 0)).toBe("1.234.567");
    expect(formatKurusPlain(1234567, 0)).toBe("1234567");
  });

  it("writes plain editing text", () => {
    expect(formatKurusPlain(123450)).toBe("1234,50");
    expect(formatKurusPlain(-5)).toBe("-0,05");
  });

  it("groups thousands", () => {
    expect(groupThousands("1234567")).toBe("1.234.567");
    expect(groupThousands("-1234")).toBe("-1.234");
    expect(groupThousands("12")).toBe("12");
  });
});

describe("parseMoney", () => {
  it.each([
    ["", null],
    ["  ", null],
    ["12", 1200],
    ["12,", 1200],
    ["12,5", 1250],
    ["12,50", 1250],
    ["1.234,56", 123456],
    ["1.234.567,8", 123456780],
    ["1.250", 125000],
    ["1.250.000", 125000000],
    ["12.5", 1250],
    ["12.", 1200],
    ["0.25", 25],
    [",5", 50],
    [",", null],
    [".", null],
    ["1.250.", null],
    ["1.250.0", null],
    ["1.234,56 TL", 123456],
    ["₺1.234,56", 123456],
    ["+12", 1200],
  ])("reads %j", (text, expected) => {
    expect(value(text)).toBe(expected);
  });

  it.each([
    "12a",
    "1,2,3",
    "12,345",
    "1.23,4",
    "1,2.3",
    "0.250",
    "1.2345",
    "1.2.3.4",
    "-12",
    "99999999999999999",
  ])("refuses %j", (text) => {
    expect(value(text)).toBe("refused");
  });

  it("takes a minus only when allowed", () => {
    expect(value("-", 2, true)).toBeNull();
    expect(value("-12,5", 2, true)).toBe(-1250);
    expect(value("-0", 2, true)).toBe(0);
  });

  it("follows the scale", () => {
    expect(value("12", 0)).toBe(12);
    expect(value("12,5", 0)).toBe("refused");
    expect(value("1,234", 3)).toBe(1234);
  });
});
