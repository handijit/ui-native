import { fireEvent, render, screen } from "@testing-library/react-native";
import type { ReactElement } from "react";
import { Text as NativeText } from "react-native";

import {
  Badge,
  Checkbox,
  checkTheme,
  contrast,
  createTheme,
  TextLink,
  ThemeProvider,
} from "../lib";
import type { Brand, ColorScheme } from "../lib";
import { parseHexColor, readableOn } from "../lib/helpers/contrast.helper";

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

const colorOf = (text: string): unknown =>
  flat(screen.getByText(text).props.style).color;

const GREEN: Brand = {
  light: { link: "#11623a", linkHover: "#0b4428" },
  dark: { link: "#7fd6a2", linkHover: "#a8e6c0" },
};

describe("link colour roles", () => {
  it.each<ColorScheme>(["light", "dark"])(
    "default to primaryText in %s and pass checkTheme",
    (scheme) => {
      const theme = createTheme(scheme);
      expect(theme.color.link).toBe(theme.color.primaryText);
      expect(theme.color.linkHover).toBe(theme.color.primaryText);
      expect(checkTheme(createTheme(scheme, GREEN))).toEqual([]);
    }
  );

  it("names a brand link that does not read on the surfaces", () => {
    const problems = checkTheme(
      createTheme("light", { light: { link: "#7fd6a2" } })
    );
    expect(problems.map((p) => [p.foreground, p.background])).toEqual([
      ["link", "bgPage"],
      ["link", "bgSurface"],
      ["link", "bgRaised"],
    ]);
  });
});

describe("TextLink link colour", () => {
  it("draws link, linkHover while pressed, and follows a brand", async () => {
    await withTheme(
      <>
        <TextLink onPress={jest.fn()} hasArrow>
          Tümü
        </TextLink>
        <TextLink onPress={jest.fn()} variant="inline" testID="inline">
          koşullar
        </TextLink>
        <TextLink onPress={jest.fn()} tone="muted">
          Vazgeç
        </TextLink>
      </>,
      "light",
      GREEN
    );
    expect(colorOf("Tümü")).toBe("#11623a");
    expect(colorOf("koşullar")).toBe("#11623a");
    expect(colorOf("Vazgeç")).toBe(createTheme("light").color.text2);

    await fireEvent(screen.getByRole("link", { name: "Tümü" }), "pressIn");
    expect(colorOf("Tümü")).toBe("#0b4428");
    await fireEvent(screen.getByRole("link", { name: "Tümü" }), "pressOut");
    expect(colorOf("Tümü")).toBe("#11623a");

    await fireEvent(screen.getByTestId("inline"), "pressIn");
    expect(colorOf("koşullar")).toBe("#0b4428");
    await fireEvent(screen.getByTestId("inline"), "pressOut");
    expect(colorOf("koşullar")).toBe("#11623a");

    await fireEvent(screen.getByRole("link", { name: "Vazgeç" }), "pressIn");
    expect(colorOf("Vazgeç")).toBe(createTheme("light").color.text2);
  });

  it("is the colour of a Checkbox label link", async () => {
    await withTheme(
      <Checkbox
        label="Sözleşmeyi okudum"
        labelLink={{ text: "Sözleşmeyi", onPress: jest.fn() }}
        isChecked={false}
        onChange={jest.fn()}
        testID="terms"
      />,
      "dark",
      GREEN
    );
    expect(flat(screen.getByTestId("terms-link").props.style).color).toBe(
      "#7fd6a2"
    );
  });
});

describe("parseHexColor and readableOn", () => {
  it("accepts #rrggbb and #rgb only", () => {
    expect(parseHexColor(" #9B111E ")).toBe("#9b111e");
    expect(parseHexColor("#F0a")).toBe("#ff00aa");
    for (const value of [
      "9b111e",
      "#9b111",
      "red",
      "rgb(0,0,0)",
      "",
      12,
      null,
      undefined,
    ]) {
      expect(parseHexColor(value)).toBeUndefined();
    }
  });

  it("picks the best candidate that reaches the minimum", () => {
    const pairs = [
      ["dark", "#091122"],
      ["light", "#ffffff"],
    ] as const;
    expect(readableOn("#9b111e", pairs)).toBe("light");
    expect(readableOn("#ffd700", pairs)).toBe("dark");
    expect(readableOn("#7a7a7a", pairs)).toBeUndefined();
    expect(readableOn("#7a7a7a", pairs, 3)).toBe("dark");
    expect(readableOn("#7a7a7a", [])).toBeUndefined();
  });
});

describe("Badge data colour", () => {
  const fgOf = (label: string): string =>
    flat(screen.getByText(label).props.style).color as string;
  const bgOf = (id: string): unknown =>
    flat(screen.getByTestId(id).props.style).backgroundColor;

  it.each<ColorScheme>(["light", "dark"])(
    "fills with the colour and picks an AA text role in %s",
    async (scheme) => {
      await withTheme(
        <>
          <Badge color="#9B111E" shape="pill" testID="ruby">
            Yakut üye
          </Badge>
          <Badge color="#fd0" testID="gold">
            Altın Kulüp
          </Badge>
        </>,
        scheme
      );
      expect(bgOf("ruby")).toBe("#9b111e");
      expect(flat(screen.getByTestId("ruby").props.style).borderRadius).toBe(
        999
      );
      expect(bgOf("gold")).toBe("#ffdd00");
      expect(contrast(fgOf("Yakut üye"), "#9b111e")).toBeGreaterThanOrEqual(
        4.5
      );
      expect(contrast(fgOf("Altın Kulüp"), "#ffdd00")).toBeGreaterThanOrEqual(
        4.5
      );
      const theme = createTheme(scheme);
      expect([
        theme.color.text,
        theme.color.bgSurface,
        theme.color.onPrimary,
      ]).toContain(fgOf("Yakut üye"));
    }
  );

  it("falls back to the tone for an invalid or unreadable colour", async () => {
    const theme = createTheme("light");
    await withTheme(
      <>
        <Badge color="ruby" testID="name">
          Ad
        </Badge>
        <Badge color="#7a7a7a" testID="grey">
          Gri
        </Badge>
        <Badge color="#zzzzzz" tone="primary" variant="solid" testID="solid">
          Düz
        </Badge>
        <Badge testID="plain">Sade</Badge>
      </>
    );
    expect(bgOf("name")).toBe(theme.color.neutralBg);
    expect(fgOf("Ad")).toBe(theme.color.neutralFg);
    expect(bgOf("grey")).toBe(theme.color.neutralBg);
    expect(bgOf("solid")).toBe(theme.color.primary);
    expect(fgOf("Düz")).toBe(theme.color.onPrimary);
    expect(bgOf("plain")).toBe(theme.color.neutralBg);
    expect(flat(screen.getByTestId("plain").props.style).borderRadius).toBe(
      theme.radius.xs
    );
  });

  it("gives the icon the chosen text colour", async () => {
    const renderIcon = jest.fn((color: string) => (
      <NativeText>{color}</NativeText>
    ));
    await withTheme(
      <Badge color="#9b111e" renderIcon={renderIcon}>
        Yakut üye
      </Badge>
    );
    expect(renderIcon).toHaveBeenCalledWith(fgOf("Yakut üye"));
  });
});
