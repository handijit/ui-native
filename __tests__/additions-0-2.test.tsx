import { fireEvent, render, screen } from "@testing-library/react-native";
import type { ReactElement } from "react";

import {
  AppBar,
  Badge,
  BottomTabBar,
  checkTheme,
  CountBadge,
  createTheme,
  formatPrice,
  Icon,
  IconButton,
  PressableArea,
  Price,
  Surface,
  SURFACE_TEXT,
  Text,
  ThemeProvider,
  useTheme,
} from "../lib";
import type { BadgeTone, Brand, SurfaceTone } from "../lib";
import { targetSlop } from "../lib/components/PressableArea";

const withTheme = async (
  element: ReactElement,
  scheme: "light" | "dark" = "light",
  brand?: Brand
) =>
  await render(
    <ThemeProvider scheme={scheme} brand={brand}>
      {element}
    </ThemeProvider>
  );

const flat = (style: unknown): Record<string, unknown> =>
  Object.assign({}, ...[style].flat(Infinity as 1).filter(Boolean));

const renderIcon = (color: string) => <Icon name="search" color={color} />;

describe("BottomTabBar 0.2", () => {
  it("weights tabs, wraps labels, picks badge tones and dots, and rings badges", async () => {
    await withTheme(
      <BottomTabBar
        aria-label="Ana menü"
        activeKey="home"
        onSelect={jest.fn()}
        hasBadgeRing
        items={[
          { key: "home", label: "Ana sayfa", renderIcon },
          {
            key: "projects",
            label: "Projeler / Kanallar",
            renderIcon,
            weight: 1.5,
            labelLines: 2,
          },
          {
            key: "chat",
            label: "Mesajlar",
            renderIcon,
            badge: 4,
            badgeTone: "primary",
            badgeLabel: "4 okunmamış",
          },
          {
            key: "news",
            label: "Akış",
            renderIcon,
            badgeVariant: "dot",
            badgeTone: "accent",
          },
          {
            key: "seen",
            label: "Bildirimler",
            renderIcon,
            badgeVariant: "dot",
            badge: 0,
          },
        ]}
      />
    );
    const projects = screen.getByRole("tab", { name: "Projeler / Kanallar" });
    expect(flat(projects.props.style).flex).toBe(1.5);
    expect(
      flat(screen.getByRole("tab", { name: "Ana sayfa" }).props.style).flex
    ).toBe(1);
    expect(screen.getByText("Projeler / Kanallar").props.numberOfLines).toBe(2);
    expect(
      screen.getByRole("tab", { name: "Mesajlar, 4 okunmamış" })
    ).toBeOnTheScreen();
    expect(screen.getByRole("tab", { name: "Akış, yeni" })).toBeOnTheScreen();
    expect(screen.getByRole("tab", { name: "Bildirimler" })).toBeOnTheScreen();
    let badge = screen.getByText("4", { includeHiddenElements: true }).parent;
    while (badge && flat(badge.props.style).borderWidth === undefined) {
      badge = badge.parent;
    }
    expect(flat(badge?.props.style)).toMatchObject({
      backgroundColor: "#2661fa",
      borderColor: "#ffffff",
      borderWidth: 2,
    });
  });

  it("long-presses a tab and offers it to screen readers", async () => {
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
            longPressLabel: "Hesap değiştir",
          },
          { key: "home", label: "Ana sayfa", renderIcon },
        ]}
      />
    );
    const tab = screen.getByRole("tab", { name: "Profil" });
    expect(tab.props.accessibilityHint).toBe("Hesap değiştir");
    expect(tab.props.accessibilityActions).toEqual([
      { name: "longpress", label: "Hesap değiştir" },
    ]);
    await fireEvent(tab, "longPress");
    await fireEvent(tab, "accessibilityAction", {
      nativeEvent: { actionName: "longpress" },
    });
    await fireEvent(tab, "accessibilityAction", {
      nativeEvent: { actionName: "activate" },
    });
    expect(onLongPress).toHaveBeenCalledTimes(2);
    expect(
      screen.getByRole("tab", { name: "Ana sayfa" }).props.accessibilityHint
    ).toBeUndefined();
  });

  it("uses the default long-press hint", async () => {
    await withTheme(
      <BottomTabBar
        activeKey="me"
        onSelect={jest.fn()}
        items={[
          { key: "me", label: "Profil", renderIcon, onLongPress: jest.fn() },
        ]}
      />
    );
    expect(
      screen.getByRole("tab", { name: "Profil" }).props.accessibilityHint
    ).toBe("Diğer seçenekler için basılı tutun");
  });
});

describe("CountBadge 0.2", () => {
  it("draws the accent tone, a dot with its label and rings on icons", async () => {
    await withTheme(
      <>
        <CountBadge count={3} tone="accent" hasRing testID="accent" />
        <CountBadge variant="dot" aria-label="Yeni gönderi" testID="dot" />
        <CountBadge variant="dot" hasRing testID="plain" />
        <CountBadge variant="dot" count={0} testID="none" />
      </>,
      "dark"
    );
    expect(flat(screen.getByTestId("accent").props.style)).toMatchObject({
      borderWidth: 2,
      borderColor: createTheme("dark").color.bgSurface,
      backgroundColor: createTheme("dark").color.accent,
    });
    expect(flat(screen.getByText("3").props.style).color).toBe("#ffffff");
    expect(screen.getByLabelText("Yeni gönderi")).toBeOnTheScreen();
    expect(screen.getByLabelText("yeni")).toBeOnTheScreen();
    expect(flat(screen.getByTestId("plain").props.style).width).toBe(14);
    expect(flat(screen.getByTestId("dot").props.style).width).toBe(10);
    expect(screen.queryByTestId("none")).toBeNull();
  });
});

describe("Badge brand tones", () => {
  it.each<[BadgeTone, string, string, string]>([
    ["primary", "#f4f7fd", "#2661fa", "#ffffff"],
    ["accent", "#fdf5f2", "#e54728", "#ffffff"],
  ])("draws %s soft, solid and outline", async (tone, soft, solid, onSolid) => {
    await withTheme(
      <>
        <Badge tone={tone} testID="soft">
          Yeni
        </Badge>
        <Badge tone={tone} variant="solid" testID="solid">
          Kampanya
        </Badge>
        <Badge tone={tone} variant="outline" testID="outline">
          Öne çıkan
        </Badge>
      </>
    );
    expect(flat(screen.getByTestId("soft").props.style).backgroundColor).toBe(
      soft
    );
    expect(flat(screen.getByTestId("solid").props.style).backgroundColor).toBe(
      solid
    );
    expect(flat(screen.getByText("Kampanya").props.style).color).toBe(onSolid);
    expect(
      flat(screen.getByTestId("outline").props.style).backgroundColor
    ).toBe("transparent");
  });
});

describe("Surface", () => {
  const TONES: SurfaceTone[] = [
    "page",
    "surface",
    "raised",
    "inset",
    "primarySoft",
    "accentSoft",
    "brand",
    "brandDeep",
  ];

  it.each(TONES)("fills %s with a readable text role", async (tone) => {
    await withTheme(
      <Surface tone={tone} hasBorder radius="md" padding={2} testID="s">
        <Text color={SURFACE_TEXT[tone]}>İçerik</Text>
      </Surface>
    );
    const style = flat(screen.getByTestId("s").props.style);
    expect(style).toMatchObject({
      borderWidth: 1,
      borderRadius: 14,
      padding: 8,
    });
    expect(screen.getByText("İçerik")).toBeOnTheScreen();
  });

  it("is a flat band by default, bordered on the white light page", async () => {
    await withTheme(<Surface testID="s" />);
    expect(flat(screen.getByTestId("s").props.style)).toMatchObject({
      backgroundColor: "#ffffff",
      borderRadius: 0,
      padding: 16,
      borderWidth: 1,
      borderColor: "#dee3ed",
    });
  });

  it("leaves the border off where the fill differs from the page, or when asked", async () => {
    const { rerender } = await withTheme(<Surface testID="s" />, "dark");
    expect(
      flat(screen.getByTestId("s").props.style).borderWidth
    ).toBeUndefined();
    await rerender(
      <ThemeProvider scheme="light">
        <Surface tone="page" testID="s" />
      </ThemeProvider>
    );
    expect(
      flat(screen.getByTestId("s").props.style).borderWidth
    ).toBeUndefined();
    await rerender(
      <ThemeProvider scheme="light">
        <Surface hasBorder={false} testID="s" />
      </ThemeProvider>
    );
    expect(
      flat(screen.getByTestId("s").props.style).borderWidth
    ).toBeUndefined();
    await rerender(
      <ThemeProvider scheme="light" brand={{ light: { bgPage: "#f1f3f7" } }}>
        <Surface testID="s" />
      </ThemeProvider>
    );
    expect(
      flat(screen.getByTestId("s").props.style).borderWidth
    ).toBeUndefined();
  });
});

describe("Price", () => {
  it("formats kuruş per TASARIM §9 without Intl", () => {
    expect(formatPrice(85000)).toBe("850,00 TL");
    expect(formatPrice(123456789)).toBe("1.234.567,89 TL");
    expect(formatPrice(-5, "₺")).toBe("−0,05 ₺");
    expect(formatPrice(99.6)).toBe("1,00 TL");
  });

  it("reads the amount, the earlier price and the discount", async () => {
    await withTheme(
      <Price
        amountKurus={85000}
        originalKurus={100000}
        discountPercent={15}
        size="lg"
        testID="p"
      />
    );
    expect(
      screen.getByLabelText("850,00 TL, eski fiyat 1.000,00 TL, %15 indirim")
    ).toBeOnTheScreen();
    expect(
      flat(
        screen.getByText("1.000,00 TL", { includeHiddenElements: true }).props
          .style
      ).textDecorationLine
    ).toBe("line-through");
    expect(
      screen.getByText("%15", { includeHiddenElements: true })
    ).toBeOnTheScreen();
  });

  it("is just the amount without a discount, in any size and currency", async () => {
    await withTheme(
      <>
        <Price amountKurus={250} size="sm" />
        <Price amountKurus={0} size="xl" discountPercent={0} currency="₺" />
        <Price
          amountKurus={1000}
          aria-label="Toplam 10 lira"
          formatDiscount={(p) => `-${p}%`}
          discountPercent={5}
          discountTone="accent"
        />
      </>
    );
    expect(screen.getByLabelText("2,50 TL")).toBeOnTheScreen();
    expect(screen.getByLabelText("0,00 ₺")).toBeOnTheScreen();
    expect(screen.getByLabelText("Toplam 10 lira")).toBeOnTheScreen();
    expect(
      screen.getByText("-5%", { includeHiddenElements: true })
    ).toBeOnTheScreen();
  });
});

describe("AppBar titleVariant", () => {
  it("draws the title in the role and weight asked for", async () => {
    await withTheme(
      <AppBar title="Hayır" titleVariant="title3" titleWeight="extrabold" />
    );
    expect(
      flat(screen.getByRole("heading", { name: "Hayır" }).props.style)
    ).toMatchObject({ fontSize: 22, fontWeight: "800" });
  });

  it("follows a brand that reshapes the role", async () => {
    await withTheme(<AppBar title="Akış" titleVariant="title3" />, "light", {
      type: { title3: { fontSize: 20, lineHeight: 26, weight: "extrabold" } },
    });
    expect(
      flat(screen.getByRole("heading", { name: "Akış" }).props.style)
    ).toMatchObject({ fontSize: 20, fontWeight: "800" });
  });
});

describe("IconButton isSelected", () => {
  it("is announced as selected and switches its icon", async () => {
    const icon = jest.fn((color: string, isSelected: boolean) => (
      <Icon name={isSelected ? "star" : "search"} color={color} />
    ));
    await withTheme(
      <>
        <IconButton aria-label="Beğen" renderIcon={icon} isSelected />
        <IconButton aria-label="Kaydet" renderIcon={icon} isSelected={false} />
        <IconButton aria-label="Paylaş" renderIcon={icon} />
      </>
    );
    const like = screen.getByRole("button", { name: "Beğen", selected: true });
    expect(flat(like.props.style).backgroundColor).toBe("#f4f7fd");
    expect(icon).toHaveBeenCalledWith("#053dea", true);
    expect(
      screen.getByRole("button", { name: "Kaydet", selected: false })
    ).toBeOnTheScreen();
    expect(
      screen.getByRole("button", { name: "Paylaş" }).props["aria-selected"]
    ).toBeUndefined();
  });
});

describe("PressableArea", () => {
  it("presses, long-presses, grows to a 44-point target and fades while pressed", async () => {
    const onPress = jest.fn();
    const onLongPress = jest.fn();
    await withTheme(
      <PressableArea
        aria-label="Ana sayfaya dön"
        onPress={onPress}
        onLongPress={onLongPress}
        isSelected
        testID="logo"
      >
        <Text>Logo</Text>
      </PressableArea>
    );
    const area = screen.getByRole("button", { name: "Ana sayfaya dön" });
    await fireEvent.press(area);
    await fireEvent(area, "longPress");
    expect(onPress).toHaveBeenCalled();
    expect(onLongPress).toHaveBeenCalled();
    await fireEvent(area, "layout", {
      nativeEvent: { layout: { width: 100, height: 24 } },
    });
    expect(
      screen.getByRole("button", { name: "Ana sayfaya dön" }).props.hitSlop
    ).toEqual({ top: 10, bottom: 10, left: 0, right: 0 });
    expect(targetSlop(0, 0)).toEqual({
      top: 22,
      bottom: 22,
      left: 22,
      right: 22,
    });
    expect(
      screen.getByRole("button", { name: "Ana sayfaya dön", selected: true })
    ).toBeOnTheScreen();
  });

  it("is disabled and can be a link", async () => {
    const onPress = jest.fn();
    await withTheme(
      <PressableArea
        aria-label="Web sitesi"
        role="link"
        isDisabled
        onPress={onPress}
      >
        <Text>site</Text>
      </PressableArea>
    );
    const link = screen.getByRole("link", { name: "Web sitesi" });
    expect(link).toBeDisabled();
    await fireEvent.press(link);
    expect(onPress).not.toHaveBeenCalled();
    expect(flat(link.props.style).opacity).toBe(0.45);
  });
});

describe("Brand marks", () => {
  const BRAND: Brand = {
    marks: {
      logoOrange: { light: "#ff6000", dark: "#ff8a3d" },
      logoGreen: { light: "#2e9e3e", dark: "#5ccf6b" },
    },
  };

  it("resolves marks per scheme and leaves them out of checkTheme", () => {
    const light = createTheme("light", BRAND);
    const dark = createTheme("dark", BRAND);
    expect(light.marks).toEqual({
      logoOrange: "#ff6000",
      logoGreen: "#2e9e3e",
    });
    expect(dark.marks.logoOrange).toBe("#ff8a3d");
    expect(createTheme("light").marks).toEqual({});
    expect(checkTheme(light)).toEqual([]);
    expect(checkTheme(dark)).toEqual([]);
  });

  it("reaches app code through useTheme", async () => {
    const Probe = () => <Text>{useTheme().marks.logoGreen}</Text>;
    await withTheme(<Probe />, "dark", BRAND);
    expect(screen.getByText("#5ccf6b")).toBeOnTheScreen();
  });
});
