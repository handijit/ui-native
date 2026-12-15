import { fireEvent, render, screen } from "@testing-library/react-native";
import type { ReactElement } from "react";

import {
  BottomSheet,
  BottomTabBar,
  Checkbox,
  createTheme,
  Icon,
  IconButton,
  Text,
  ThemeProvider,
  useMarks,
} from "../lib";
import type { Brand } from "../lib";
import { labelScale } from "../lib/components/BottomTabBar";
import { splitLink } from "../lib/components/Checkbox";

const withTheme = async (element: ReactElement, brand?: Brand) =>
  await render(<ThemeProvider brand={brand}>{element}</ThemeProvider>);

const flat = (style: unknown): Record<string, unknown> =>
  Object.assign({}, ...[style].flat(Infinity as 1).filter(Boolean));

const renderIcon = (color: string) => <Icon name="search" color={color} />;

describe("BottomTabBar labels 0.3", () => {
  it("keeps the caption size by default and takes the brand's tabLabel", async () => {
    const items = [{ key: "home", label: "Ana sayfa", renderIcon }];
    const { rerender } = await withTheme(
      <BottomTabBar items={items} activeKey="home" onSelect={jest.fn()} />
    );
    const label = () => screen.getByText("Ana sayfa");
    expect(flat(label().props.style)).toMatchObject({
      fontSize: 12,
      lineHeight: 17,
    });
    expect(label().props.maxFontSizeMultiplier).toBe(1.3);
    expect(label().props.numberOfLines).toBe(1);

    const SMALL: Brand = {
      type: { tabLabel: { fontSize: 10, lineHeight: 12 } },
    };
    await rerender(
      <ThemeProvider brand={SMALL}>
        <BottomTabBar items={items} activeKey="home" onSelect={jest.fn()} />
      </ThemeProvider>
    );
    expect(flat(label().props.style)).toMatchObject({
      fontSize: 10,
      lineHeight: 12,
    });
    // Large text still grows it, up to what a caption label grows to (15.6 pt).
    expect(label().props.maxFontSizeMultiplier).toBe(1.56);

    await rerender(
      <ThemeProvider>
        <BottomTabBar
          items={items}
          activeKey="home"
          onSelect={jest.fn()}
          labelVariant="small"
        />
      </ThemeProvider>
    );
    expect(flat(label().props.style).fontSize).toBe(13);
    expect(labelScale(13, 12)).toBe(1.3);
  });

  it("names the long-press action and its hint apart, and keeps longPressLabel", async () => {
    const onLongPress = jest.fn();
    await withTheme(
      <BottomTabBar
        activeKey="me"
        onSelect={jest.fn()}
        items={[
          {
            key: "me",
            label: "Profil",
            renderIcon,
            onLongPress,
            longPressActionLabel: "Kimlik değiştir",
            longPressHint: "Kimlik değiştirmek için basılı tut",
          },
          {
            key: "old",
            label: "Eski",
            renderIcon,
            onLongPress,
            longPressLabel: "Hesap değiştir",
          },
          { key: "plain", label: "Sade", renderIcon, onLongPress },
        ]}
      />
    );
    const me = screen.getByRole("tab", { name: "Profil" });
    expect(me.props.accessibilityHint).toBe(
      "Kimlik değiştirmek için basılı tut"
    );
    expect(me.props.accessibilityActions).toEqual([
      { name: "longpress", label: "Kimlik değiştir" },
    ]);
    const old = screen.getByRole("tab", { name: "Eski" });
    expect(old.props.accessibilityHint).toBe("Hesap değiştir");
    expect(old.props.accessibilityActions).toEqual([
      { name: "longpress", label: "Hesap değiştir" },
    ]);
    const plain = screen.getByRole("tab", { name: "Sade" });
    expect(plain.props.accessibilityHint).toBe(
      "Diğer seçenekler için basılı tutun"
    );
    expect(plain.props.accessibilityActions).toEqual([
      { name: "longpress", label: "Diğer seçenekler" },
    ]);
  });
});

describe("IconButton selectedStyle", () => {
  it("fills by default and changes only the icon with `icon`", async () => {
    const icon = jest.fn((color: string, isSelected: boolean) => (
      <Icon name={isSelected ? "star" : "search"} color={color} />
    ));
    await withTheme(
      <>
        <IconButton aria-label="Dolu" renderIcon={icon} isSelected />
        <IconButton
          aria-label="Simge"
          renderIcon={icon}
          isSelected
          selectedStyle="icon"
        />
      </>
    );
    expect(
      flat(screen.getByRole("button", { name: "Dolu" }).props.style)
        .backgroundColor
    ).toBe("#f4f7fd");
    expect(
      flat(
        screen.getByRole("button", { name: "Simge", selected: true }).props
          .style
      ).backgroundColor
    ).toBe("transparent");
    expect(icon).toHaveBeenLastCalledWith("#053dea", true);
  });
});

describe("BottomSheet headerAlign", () => {
  it("starts the title by default and centres title and description on request", async () => {
    const { rerender } = await withTheme(
      <BottomSheet
        isOpen
        onClose={jest.fn()}
        title="Filtre"
        description="Kısa açıklama"
      >
        <Text>Gövde</Text>
      </BottomSheet>
    );
    const heading = () => screen.getByRole("heading", { name: "Filtre" });
    expect(flat(heading().props.style).textAlign).toBeUndefined();
    expect(
      flat(screen.getByText("Kısa açıklama").props.style).textAlign
    ).toBeUndefined();

    await rerender(
      <ThemeProvider>
        <BottomSheet
          isOpen
          onClose={jest.fn()}
          title="Filtre"
          description="Kısa açıklama"
          headerAlign="center"
        >
          <Text>Gövde</Text>
        </BottomSheet>
      </ThemeProvider>
    );
    expect(flat(heading().props.style).textAlign).toBe("center");
    expect(flat(screen.getByText("Kısa açıklama").props.style).textAlign).toBe(
      "center"
    );
  });

  it("centres without a balance when the sheet has no close button", async () => {
    await withTheme(
      <BottomSheet
        isOpen
        onClose={jest.fn()}
        title="Onay"
        headerAlign="center"
        isDismissible={false}
      >
        <Text>Gövde</Text>
      </BottomSheet>
    );
    expect(
      flat(screen.getByRole("heading", { name: "Onay" }).props.style).textAlign
    ).toBe("center");
    expect(screen.queryByRole("button", { name: "Kapat" })).toBeNull();
  });
});

describe("Checkbox labelLink", () => {
  const SENTENCE = "Temel Kullanıcı Sözleşmesi'ni okudum, kabul ediyorum";

  it("toggles on the row, opens the link on its words, and reads the whole sentence", async () => {
    const onChange = jest.fn();
    const onOpen = jest.fn();
    await withTheme(
      <Checkbox
        label={SENTENCE}
        labelLink={{ text: "Temel Kullanıcı Sözleşmesi", onPress: onOpen }}
        isChecked={false}
        onChange={onChange}
        testID="terms"
      />
    );
    const box = screen.getByRole("checkbox", { name: SENTENCE });
    expect(box.props.accessibilityActions).toEqual([
      { name: "openLink", label: "Aç: Temel Kullanıcı Sözleşmesi" },
    ]);
    await fireEvent.press(screen.getByTestId("terms-link"));
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent(box, "accessibilityAction", {
      nativeEvent: { actionName: "openLink" },
    });
    await fireEvent(box, "accessibilityAction", {
      nativeEvent: { actionName: "activate" },
    });
    expect(onOpen).toHaveBeenCalledTimes(2);
    await fireEvent.press(box);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("takes an action label and appends a link the label lacks", async () => {
    const onOpen = jest.fn();
    await withTheme(
      <Checkbox
        label="Kabul ediyorum:"
        labelLink={{
          text: "Sözleşme",
          onPress: onOpen,
          actionLabel: "Sözleşmeyi oku",
        }}
        isChecked
        onChange={jest.fn()}
      />
    );
    const box = screen.getByRole("checkbox", {
      name: "Kabul ediyorum: Sözleşme",
    });
    expect(box.props.accessibilityActions).toEqual([
      { name: "openLink", label: "Sözleşmeyi oku" },
    ]);
    expect(splitLink("abc", "")).toEqual({
      before: "abc",
      after: "",
      sentence: "abc",
    });
    expect(splitLink("a b c", "b")).toEqual({
      before: "a ",
      after: " c",
      sentence: "a b c",
    });
  });
});

describe("useMarks", () => {
  const BRAND = {
    marks: { logoOrange: { light: "#ff6000", dark: "#ff8a3d" } },
  } satisfies Brand;

  it("types the marks by name and resolves them per scheme", async () => {
    const theme = createTheme("dark", BRAND);
    const orange: string = theme.marks.logoOrange;
    expect(orange).toBe("#ff8a3d");
    // @ts-expect-error -- a mark the brand does not declare
    expect(theme.marks.logoBlue).toBeUndefined();

    const Probe = () => {
      const marks = useMarks(BRAND.marks);
      // @ts-expect-error -- a mark the brand does not declare
      void marks.logoBlue;
      return <Text>{marks.logoOrange}</Text>;
    };
    await render(
      <ThemeProvider scheme="dark" brand={BRAND}>
        <Probe />
      </ThemeProvider>
    );
    expect(screen.getByText("#ff8a3d")).toBeOnTheScreen();
  });
});
