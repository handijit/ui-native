import { act, fireEvent, render, screen } from "@testing-library/react-native";
import type { ReactElement } from "react";
import { useState } from "react";
import { AccessibilityInfo, Text as NativeText } from "react-native";

import {
  BottomSheet,
  BottomTabBar,
  Button,
  Combobox,
  DEFAULT_LABELS,
  Field,
  formatDecimal,
  Icon,
  matchesSearch,
  normalizeSearchTerm,
  Price,
  Progress,
  Text,
  ThemeProvider,
} from "../lib";
import type { ComboboxOption } from "../lib";
import { ANNOUNCE_DELAY } from "../lib/components/Combobox";

const withTheme = async (element: ReactElement) =>
  await render(<ThemeProvider>{element}</ThemeProvider>);

const flat = (style: unknown): Record<string, unknown> =>
  Object.assign({}, ...[style].flat(Infinity as 1).filter(Boolean));

const renderIcon = (color: string) => <Icon name="search" color={color} />;

describe("search helpers", () => {
  it("folds Turkish case and marks", () => {
    expect(normalizeSearchTerm("  İSTANBUL  Iğdır ")).toBe("istanbul igdir");
    expect(normalizeSearchTerm("Şanlıurfa Çorum Düzce Öße")).toBe(
      "sanliurfa corum duzce osse"
    );
    // Decomposed text: "e" + combining acute.
    expect(normalizeSearchTerm("Café")).toBe("cafe");
    expect(matchesSearch("Iğdır", "ığd")).toBe(true);
    expect(matchesSearch("İzmir", "izm")).toBe(true);
    expect(matchesSearch("Kırşehir", "KIRS")).toBe(true);
    expect(matchesSearch("Ankara", "bursa")).toBe(false);
    expect(matchesSearch("Ankara", "")).toBe(true);
  });
});

describe("formatDecimal", () => {
  it("writes a decimal comma and drops trailing zeros", () => {
    expect(formatDecimal(15)).toBe("15");
    expect(formatDecimal(23.4)).toBe("23,4");
    expect(formatDecimal(33.333)).toBe("33,3");
    expect(formatDecimal(9.96)).toBe("10");
    expect(formatDecimal(1234.5)).toBe("1.234,5");
    expect(formatDecimal(-2.25, 2)).toBe("-2,25");
    expect(formatDecimal(-0.01)).toBe("0");
    expect(formatDecimal(7.8, 0)).toBe("8");
  });
});

describe("Price fractional discount", () => {
  it("shows and reads a fraction with a comma, a whole percent as before", async () => {
    await withTheme(
      <>
        <Price
          amountKurus={76600}
          originalKurus={100000}
          discountPercent={23.4}
          testID="fraction"
        />
        <Price amountKurus={85000} discountPercent={15} testID="whole" />
      </>
    );
    expect(screen.getByText("%23,4")).toBeOnTheScreen();
    expect(screen.getByTestId("fraction").props["aria-label"]).toBe(
      "766,00 TL, eski fiyat 1.000,00 TL, %23,4 indirim"
    );
    expect(screen.getByText("%15")).toBeOnTheScreen();
    expect(screen.getByTestId("whole").props["aria-label"]).toBe(
      "850,00 TL, %15 indirim"
    );
    expect(DEFAULT_LABELS.discountOff(15)).toBe("%15 indirim");
  });
});

describe("Progress tones 0.4", () => {
  it("fills with primary and accent", async () => {
    await withTheme(
      <>
        <Progress value={50} aria-label="Bir" tone="primary" />
        <Progress value={50} aria-label="İki" tone="accent" />
      </>
    );
    // The JSON tree: every view's background, to find the fill colours.
    const backgrounds: unknown[] = [];
    const walk = (node: unknown): void => {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) return node.forEach(walk);
      const { props, children } = node as {
        props: { style?: unknown };
        children?: unknown;
      };
      backgrounds.push(flat(props.style).backgroundColor);
      walk(children);
    };
    walk(screen.toJSON());
    expect(backgrounds).toEqual(expect.arrayContaining(["#2661fa", "#fb6041"]));
  });
});

describe("BottomTabBar renderLabel 0.4", () => {
  it("hands the label's large-text limit and style to a custom label", async () => {
    const renderLabel = jest.fn(
      (
        isActive: boolean,
        label: { maxFontSizeMultiplier: number; style: object }
      ) => (
        <NativeText
          maxFontSizeMultiplier={label.maxFontSizeMultiplier}
          style={label.style}
        >
          {isActive ? "Marka" : "marka"}
        </NativeText>
      )
    );
    await withTheme(
      <BottomTabBar
        activeKey="brand"
        onSelect={jest.fn()}
        items={[
          { key: "brand", label: "Marka", renderIcon, renderLabel },
          {
            key: "old",
            label: "Eski",
            renderIcon,
            renderLabel: () => <Text>eski</Text>,
          },
        ]}
      />
    );
    const label = screen.getByText("Marka");
    expect(label.props.maxFontSizeMultiplier).toBe(1.3);
    expect(flat(label.props.style)).toMatchObject({
      fontSize: 12,
      lineHeight: 17,
      color: "#2661fa",
      textAlign: "center",
    });
    expect(renderLabel).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ maxFontSizeMultiplier: 1.3 })
    );
    expect(screen.getByText("eski")).toBeOnTheScreen();
  });
});

describe("BottomSheet body and toolbar", () => {
  it("draws the footer line only under a body", async () => {
    const footer = <Button onPress={jest.fn()}>Tamam</Button>;
    const { rerender } = await withTheme(
      <BottomSheet
        isOpen
        onClose={jest.fn()}
        title="Yalnız düğme"
        footer={footer}
      >
        {null}
      </BottomSheet>
    );
    const footerView = () =>
      screen.getByRole("button", { name: "Tamam" }).parent?.parent;
    const hasLine = (): boolean => {
      let node = screen.getByRole("button", { name: "Tamam" }).parent;
      while (node) {
        if (flat(node.props.style).borderTopWidth === 1) return true;
        node = node.parent;
      }
      return false;
    };
    expect(footerView()).toBeTruthy();
    expect(hasLine()).toBe(false);

    await rerender(
      <ThemeProvider>
        <BottomSheet
          isOpen
          onClose={jest.fn()}
          title="Gövdeli"
          footer={footer}
          toolbar={<Text>Araç</Text>}
        >
          <Text>Gövde</Text>
        </BottomSheet>
      </ThemeProvider>
    );
    expect(hasLine()).toBe(true);
    expect(screen.getByText("Araç")).toBeOnTheScreen();
  });
});

describe("Combobox", () => {
  const OPTIONS: ComboboxOption[] = [
    { value: "01", label: "Adana" },
    { value: "06", label: "Ankara" },
    { value: "34", label: "İstanbul", description: "Marmara" },
    { value: "35", label: "İzmir", isDisabled: true },
    { value: "63", label: "Şanlıurfa" },
    { value: "76", label: "Iğdır" },
  ];

  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("filters the Turkish way, announces the results and chooses", async () => {
    const announce = jest.spyOn(AccessibilityInfo, "announceForAccessibility");
    const onChange = jest.fn();
    const Harness = () => {
      const [value, setValue] = useState<string | null>("06");
      return (
        <Field label="İl">
          {(props) => (
            <Combobox
              {...props}
              label="İl"
              options={OPTIONS}
              value={value}
              icon="search"
              searchPlaceholder="İl ara"
              testID="city"
              onChange={(next) => {
                setValue(next);
                onChange(next);
              }}
            />
          )}
        </Field>
      );
    };
    await withTheme(<Harness />);
    const trigger = () => screen.getByRole("button", { name: "İl" });
    expect(trigger()).toHaveAccessibilityValue({ text: "Ankara" });
    await fireEvent.press(trigger());
    expect(trigger()).toBeExpanded();
    expect(screen.getAllByRole("radio")).toHaveLength(6);
    expect(screen.getByRole("radio", { name: "Ankara" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "İzmir" })).toBeDisabled();
    expect(
      screen.getByRole("radio", { name: "İstanbul, Marmara" })
    ).toBeOnTheScreen();
    await act(async () => {
      jest.advanceTimersByTime(ANNOUNCE_DELAY);
    });
    expect(announce).toHaveBeenLastCalledWith("6 sonuç, Ankara seçili");

    const search = screen.getByTestId("city-search");
    expect(search.props.placeholder).toBe("İl ara");
    await fireEvent.changeText(search, "IĞD");
    expect(screen.getAllByRole("radio")).toHaveLength(1);
    await fireEvent.changeText(search, "marmara");
    expect(
      screen.getByRole("radio", { name: "İstanbul, Marmara" })
    ).toBeOnTheScreen();
    await fireEvent.changeText(search, "sanli");
    await act(async () => {
      jest.advanceTimersByTime(ANNOUNCE_DELAY);
    });
    expect(announce).toHaveBeenLastCalledWith("1 sonuç, Ankara seçili");

    await fireEvent.changeText(search, "xyz");
    expect(screen.queryAllByRole("radio")).toHaveLength(0);
    expect(screen.getByText("Eşleşen sonuç yok.")).toBeOnTheScreen();
    await act(async () => {
      jest.advanceTimersByTime(ANNOUNCE_DELAY);
    });
    expect(announce).toHaveBeenLastCalledWith("Eşleşen sonuç yok.");

    await fireEvent.changeText(search, "şanlı");
    await fireEvent.press(screen.getByRole("radio", { name: "Şanlıurfa" }));
    expect(onChange).toHaveBeenCalledWith("63");
    await act(async () => {
      jest.runAllTimers();
    });
    expect(trigger()).toHaveAccessibilityValue({ text: "Şanlıurfa" });

    // Reopening starts a new search; choosing the same option does not call onChange.
    await fireEvent.press(trigger());
    expect(screen.getAllByRole("radio")).toHaveLength(6);
    await fireEvent.press(screen.getByRole("radio", { name: "Şanlıurfa" }));
    expect(onChange).toHaveBeenCalledTimes(1);
    await fireEvent.press(trigger());
    await fireEvent.press(screen.getByRole("button", { name: "Kapat" }));
    expect(trigger()).not.toBeExpanded();
    announce.mockRestore();
  });

  it("shows its placeholder, its own empty text, and is disabled or invalid", async () => {
    const announce = jest.spyOn(AccessibilityInfo, "announceForAccessibility");
    await withTheme(
      <>
        <Combobox
          label="İlçe"
          options={OPTIONS}
          value={null}
          onChange={jest.fn()}
          placeholder="İlçe seçin"
          emptyMessage="Bu ilde böyle bir ilçe yok."
          aria-invalid
          testID="district"
        />
        <Combobox
          label="Kapalı"
          options={OPTIONS}
          value={null}
          onChange={jest.fn()}
          icon="search"
          isDisabled
        />
      </>
    );
    const trigger = screen.getByRole("button", { name: "İlçe" });
    expect(trigger).toHaveAccessibilityValue({ text: "İlçe seçin" });
    expect(screen.getByRole("button", { name: "Kapalı" })).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Kapalı" })
    ).toHaveAccessibilityValue({ text: "Seçin" });
    await fireEvent.press(trigger);
    await act(async () => {
      jest.advanceTimersByTime(ANNOUNCE_DELAY);
    });
    expect(announce).toHaveBeenLastCalledWith("6 sonuç");
    expect(screen.getByTestId("district-search").props.placeholder).toBe("Ara");
    await fireEvent.changeText(screen.getByTestId("district-search"), "qq");
    expect(screen.getByText("Bu ilde böyle bir ilçe yok.")).toBeOnTheScreen();
    announce.mockRestore();
  });

  it("works without a testID", async () => {
    await withTheme(
      <Combobox
        label="İl"
        options={OPTIONS}
        value={null}
        onChange={jest.fn()}
      />
    );
    await fireEvent.press(screen.getByRole("button", { name: "İl" }));
    expect(screen.getAllByRole("radio")).toHaveLength(6);
  });
});
