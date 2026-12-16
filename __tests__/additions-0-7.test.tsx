import { fireEvent, render, screen } from "@testing-library/react-native";
import type { ReactElement } from "react";
import { useState } from "react";

import {
  AppBar,
  Button,
  checkTheme,
  createTheme,
  DateInput,
  Field,
  formatShortDate,
  IconButton,
  Icon,
  maskShortDate,
  parseShortDate,
  Surface,
  SURFACE_TEXT,
  Text,
  ThemeProvider,
} from "../lib";
import type { Brand, ColorScheme } from "../lib";

const withTheme = async (
  element: ReactElement,
  scheme: ColorScheme = "light",
  brand?: Brand
) =>
  await render(
    <ThemeProvider scheme={scheme} brand={brand}>
      {element}
    </ThemeProvider>
  );

const flat = (style: unknown): Record<string, unknown> =>
  Object.assign({}, ...[style].flat(Infinity as 1).filter(Boolean));

const DANGER = createTheme("light").color.dangerSolid;

/** The field frame (the TextInput's parent) is drawn in the danger colour. */
const isDrawnInvalid = (label: string, danger = DANGER): boolean =>
  flat(
    (
      screen.getByLabelText(label) as unknown as {
        parent: { props: { style: unknown } };
      }
    ).parent.props.style
  ).borderColor === danger;

// A dark-gold thank-you card as a brand sets it (the Hayrat Dolap canvas values).
const GOLD: Brand = {
  light: {
    premiumSurface: "#1e1f24",
    onPremiumSurface: "#f3e7c8",
    premiumText: "#e9cf8e",
    premiumLine: "#c9a45c",
  },
  dark: {
    premiumSurface: "#16171b",
    onPremiumSurface: "#f3e7c8",
    premiumText: "#e9cf8e",
    premiumLine: "#c9a45c",
  },
};

describe("premium colour roles", () => {
  it("start from design roles in each scheme", () => {
    const light = createTheme("light");
    expect(light.color.premiumSurface).toBe(light.color.text);
    expect(light.color.onPremiumSurface).toBe(light.color.bgSurface);
    expect(light.color.premiumText).toBe(light.color.favorite);
    expect(light.color.premiumLine).toBe(light.color.favorite);
    const dark = createTheme("dark");
    expect(dark.color.premiumSurface).toBe(dark.color.bgInset);
    expect(dark.color.onPremiumSurface).toBe(dark.color.text);
    expect(dark.color.premiumText).toBe(dark.color.favorite);
  });

  it.each<ColorScheme>(["light", "dark"])(
    "pass checkTheme by default and with a gold brand in %s",
    (scheme) => {
      expect(checkTheme(createTheme(scheme))).toEqual([]);
      expect(checkTheme(createTheme(scheme, GOLD))).toEqual([]);
      expect(createTheme(scheme, GOLD).color.premiumSurface).toBe(
        GOLD[scheme]?.premiumSurface
      );
    }
  );

  it("names premium pairs that do not read", () => {
    const problems = checkTheme(
      createTheme("light", {
        light: {
          premiumSurface: "#1e1f24",
          onPremiumSurface: "#55575f",
          premiumText: "#6b5a33",
          premiumLine: "#2c2d33",
        },
      })
    );
    expect(problems.map((p) => [p.foreground, p.background])).toEqual([
      ["onPremiumSurface", "premiumSurface"],
      ["premiumText", "premiumSurface"],
      ["premiumLine", "premiumSurface"],
    ]);
  });
});

describe("Surface premium", () => {
  it("fills with premiumSurface, frames with premiumLine and names its text role", async () => {
    await withTheme(
      <Surface tone="premium" radius="md" padding={2} testID="card">
        <Surface tone="premium" radius="sm" hasBorder testID="frame">
          <Text color={SURFACE_TEXT.premium}>Örnek Kullanıcı</Text>
          <Text color="premiumText">İyi ki varsın.</Text>
        </Surface>
      </Surface>,
      "light",
      GOLD
    );
    expect(flat(screen.getByTestId("card").props.style)).toMatchObject({
      backgroundColor: "#1e1f24",
      padding: 8,
    });
    expect(flat(screen.getByTestId("frame").props.style)).toMatchObject({
      borderWidth: 1,
      borderColor: "#c9a45c",
    });
    expect(SURFACE_TEXT.premium).toBe("onPremiumSurface");
    expect(flat(screen.getByText("Örnek Kullanıcı").props.style).color).toBe(
      "#f3e7c8"
    );
    expect(flat(screen.getByText("İyi ki varsın.").props.style).color).toBe(
      "#e9cf8e"
    );
  });
});

describe("AppBar close", () => {
  const names = (): string[] =>
    screen
      .getAllByRole("button")
      .map((button) =>
        String(button.props["aria-label"] ?? button.props.accessibilityLabel)
      );

  it("puts a leading close (Kapat) in place of back by default", async () => {
    const onClose = jest.fn();
    await withTheme(
      <AppBar
        title="Yeni başvuru"
        onClose={onClose}
        actions={<Button variant="ghost">Taslağı kaydet</Button>}
      />
    );
    expect(names()[0]).toBe("Kapat");
    await fireEvent.press(screen.getByRole("button", { name: "Kapat" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("button", { name: "Geri" })).toBeNull();
  });

  it("puts close after the actions at the end", async () => {
    await withTheme(
      <AppBar
        title="Kartım"
        onClose={jest.fn()}
        closePlacement="end"
        actions={
          <IconButton
            aria-label="Paylaş"
            onPress={jest.fn()}
            renderIcon={(color) => <Icon name="arrowUp" color={color} />}
          />
        }
      />
    );
    expect(names()).toEqual(["Paylaş", "Kapat"]);
  });

  it("keeps back at the start and close at the end when both are given", async () => {
    const onBack = jest.fn();
    await withTheme(
      <AppBar title="Belgeler" onBack={onBack} onClose={jest.fn()} />
    );
    expect(names()).toEqual(["Geri", "Kapat"]);
    await fireEvent.press(screen.getByRole("button", { name: "Geri" }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });
});

describe("short date helpers", () => {
  it("masks typed digits as GG.AA.YYYY", () => {
    expect(maskShortDate("")).toBe("");
    expect(maskShortDate("1")).toBe("1");
    expect(maskShortDate("16")).toBe("16");
    expect(maskShortDate("161")).toBe("16.1");
    expect(maskShortDate("1612")).toBe("16.12");
    expect(maskShortDate("16122")).toBe("16.12.2");
    expect(maskShortDate("161220261")).toBe("16.12.2026");
    expect(maskShortDate("16/12/2026")).toBe("16.12.2026");
    expect(maskShortDate("16.12")).toBe("16.12");
    expect(maskShortDate("16.")).toBe("16");
  });

  it("parses only real calendar days", () => {
    expect(parseShortDate("16.12.2026")).toBe("2026-12-16");
    expect(parseShortDate(" 01.01.2000 ")).toBe("2000-01-01");
    expect(parseShortDate("29.02.2024")).toBe("2024-02-29");
    expect(parseShortDate("29.02.2000")).toBe("2000-02-29");
    expect(parseShortDate("29.02.2025")).toBeNull();
    expect(parseShortDate("29.02.1900")).toBeNull();
    expect(parseShortDate("31.04.2026")).toBeNull();
    expect(parseShortDate("30.04.2026")).toBe("2026-04-30");
    expect(parseShortDate("31.12.2026")).toBe("2026-12-31");
    expect(parseShortDate("00.01.2026")).toBeNull();
    expect(parseShortDate("01.13.2026")).toBeNull();
    expect(parseShortDate("01.00.2026")).toBeNull();
    expect(parseShortDate("01.01.0000")).toBeNull();
    expect(parseShortDate("16.12.26")).toBeNull();
    expect(parseShortDate("2026-12-16")).toBeNull();
  });

  it("formats an ISO day and refuses anything else", () => {
    expect(formatShortDate("2026-12-16")).toBe("16.12.2026");
    expect(() => formatShortDate("2026-02-30")).toThrow(RangeError);
    expect(() => formatShortDate("16.12.2026")).toThrow(
      'formatShortDate: expected an ISO calendar day like "2026-12-16", received "16.12.2026"'
    );
  });
});

describe("DateInput", () => {
  const Harness = ({
    initial = null,
    onChange,
    placeholder,
  }: {
    initial?: string | null;
    onChange?: (value: string | null) => void;
    placeholder?: string;
  }) => {
    const [value, setValue] = useState<string | null>(initial);
    return (
      <>
        <Field label="Başlangıç">
          {(field) => (
            <DateInput
              {...field}
              value={value}
              placeholder={placeholder}
              onChange={(next) => {
                setValue(next);
                onChange?.(next);
              }}
            />
          )}
        </Field>
        <Text>{`değer:${value}`}</Text>
        <Button onPress={() => setValue(null)}>Sıfırla</Button>
        <Button onPress={() => setValue("2027-01-05")}>Ayarla</Button>
      </>
    );
  };
  const input = () => screen.getByLabelText("Başlangıç");

  it("masks the digits, reports a real day and opens a number pad", async () => {
    const onChange = jest.fn();
    await withTheme(<Harness onChange={onChange} />);
    expect(input().props).toMatchObject({
      placeholder: "GG.AA.YYYY",
      keyboardType: "number-pad",
      inputMode: "numeric",
      maxLength: 10,
      accessibilityHint: "Gün, ay ve yıl; örneğin 16.12.2026",
    });
    await fireEvent(input(), "focus");
    await fireEvent.changeText(input(), "1612");
    expect(input().props.value).toBe("16.12");
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent.changeText(input(), "16.12.2026");
    expect(onChange).toHaveBeenLastCalledWith("2026-12-16");
    expect(screen.getByText("değer:2026-12-16")).toBeOnTheScreen();
    await fireEvent.changeText(input(), "16.12.202");
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("marks text that is not a real day invalid once it loses focus", async () => {
    const onFocus = jest.fn();
    const onBlur = jest.fn();
    await withTheme(
      <DateInput
        aria-label="Doğum tarihi"
        value={null}
        onChange={jest.fn()}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    );
    const field = () => screen.getByLabelText("Doğum tarihi");
    await fireEvent(field(), "focus");
    await fireEvent.changeText(field(), "31022026");
    expect(field().props.value).toBe("31.02.2026");
    expect(isDrawnInvalid("Doğum tarihi")).toBe(false);
    await fireEvent(field(), "blur");
    expect(isDrawnInvalid("Doğum tarihi")).toBe(true);
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it("shows a value set from outside and an empty field when it is cleared", async () => {
    await withTheme(<Harness initial="2026-04-30" placeholder="Başlangıç" />);
    expect(input().props.value).toBe("30.04.2026");
    expect(input().props.placeholder).toBe("Başlangıç");
    await fireEvent.changeText(input(), "01.0");
    expect(input().props.value).toBe("01.0");
    await fireEvent.press(screen.getByRole("button", { name: "Ayarla" }));
    expect(input().props.value).toBe("05.01.2027");
    await fireEvent.changeText(input(), "05.01.2028");
    await fireEvent.press(screen.getByRole("button", { name: "Sıfırla" }));
    expect(input().props.value).toBe("");
    await fireEvent(input(), "blur");
    expect(isDrawnInvalid("Başlangıç")).toBe(false);
  });

  it("keeps an error the Field sets and reads it before the format", async () => {
    await withTheme(
      <Field label="Bitiş" error="Bitiş başlangıçtan önce olamaz.">
        {(field) => (
          <DateInput {...field} value="2026-01-01" onChange={jest.fn()} />
        )}
      </Field>,
      "dark"
    );
    expect(isDrawnInvalid("Bitiş", createTheme("dark").color.dangerSolid)).toBe(
      true
    );
    expect(screen.getByLabelText("Bitiş").props.accessibilityHint).toBe(
      "Bitiş başlangıçtan önce olamaz. Gün, ay ve yıl; örneğin 16.12.2026"
    );
  });
});
