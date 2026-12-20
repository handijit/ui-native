import { fireEvent, render, screen } from "@testing-library/react-native";
import { Appearance } from "react-native";

const mockScheme = jest.fn<"light" | "dark" | null, []>(() => null);
jest.mock("react-native/Libraries/Utilities/useColorScheme", () => ({
  __esModule: true,
  default: () => mockScheme(),
}));
import type { ReactElement } from "react";

import {
  Button,
  DEFAULT_LABELS,
  Icon,
  IconButton,
  LabelsProvider,
  Spinner,
  Text,
  ThemeProvider,
  useLabels,
  useTheme,
} from "../lib";
import type { Variant } from "../lib";

const withTheme = async (
  element: ReactElement,
  scheme: "light" | "dark" | "system" = "light"
) => await render(<ThemeProvider scheme={scheme}>{element}</ThemeProvider>);

const flat = (style: unknown): Record<string, unknown> =>
  Object.assign({}, ...[style].flat(Infinity as 1).filter(Boolean));

describe("ThemeProvider", () => {
  const Probe = () => <Text>{useTheme().scheme}</Text>;

  it("follows the device for system and obeys an explicit scheme", async () => {
    jest.spyOn(Appearance, "getColorScheme").mockReturnValue("dark");
    mockScheme.mockReturnValue("dark");
    await withTheme(<Probe />, "system");
    expect(screen.getByText("dark")).toBeOnTheScreen();
    await withTheme(<Probe />, "light");
    expect(screen.getByText("light")).toBeOnTheScreen();
  });

  it("falls back to the light theme without a provider", async () => {
    await render(<Probe />);
    expect(screen.getByText("light")).toBeOnTheScreen();
  });
});

describe("Text", () => {
  it("draws a role in a colour role, capped for large text", async () => {
    await withTheme(
      <Text variant="title4" color="text2" align="center">
        Başlık
      </Text>
    );
    const text = screen.getByText("Başlık");
    expect(flat(text.props.style)).toMatchObject({
      fontSize: 18,
      fontWeight: "600",
      color: "#515b6e",
      textAlign: "center",
    });
    expect(text.props.maxFontSizeMultiplier).toBe(2);
  });
});

describe("Button", () => {
  it("runs its action and names itself by its label", async () => {
    const onPress = jest.fn();
    await withTheme(<Button onPress={onPress}>Kaydet</Button>);
    await fireEvent.press(screen.getByRole("button", { name: "Kaydet" }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it.each<Variant>([
    "primary",
    "accent",
    "secondary",
    "outline",
    "soft",
    "ghost",
    "danger",
  ])("draws the %s variant in its colour roles", async (variant) => {
    await withTheme(
      <Button variant={variant} size="large" isFullWidth>
        Devam et
      </Button>
    );
    const button = screen.getByRole("button", { name: "Devam et" });
    expect(flat(button.props.style).minHeight).toBe(48);
  });

  it("tells why it cannot run and ignores presses while disabled or loading", async () => {
    const onPress = jest.fn();
    await withTheme(
      <>
        <Button onPress={onPress} isDisabled disabledReason="Önce adres seçin">
          Ödemeye geç
        </Button>
        <Button onPress={onPress} isLoading>
          Gönder
        </Button>
      </>
    );
    const disabled = screen.getByRole("button", { name: "Ödemeye geç" });
    expect(disabled).toBeDisabled();
    expect(disabled.props.accessibilityHint).toBe("Önce adres seçin");
    // Shown on screen, but read once (as the hint), not twice.
    expect(
      screen.getByText("Önce adres seçin", { includeHiddenElements: true })
    ).toBeOnTheScreen();
    await fireEvent.press(disabled);
    const busy = screen.getByRole("button", { name: "Gönder" });
    expect(busy.props.accessibilityState).toMatchObject({ busy: true });
    await fireEvent.press(busy);
    expect(onPress).not.toHaveBeenCalled();
    expect(
      screen.getByRole("progressbar", { name: "Yükleniyor" })
    ).toBeOnTheScreen();
  });

  it("keeps a 44-point target at the small size", async () => {
    await withTheme(
      <Button size="small" iconStart={<Icon name="plusLg" color="#000000" />}>
        Ekle
      </Button>
    );
    expect(screen.getByRole("button", { name: "Ekle" }).props.hitSlop).toBe(4);
  });
});

describe("IconButton", () => {
  it("names the icon-only control and paints the icon in the variant's colour", async () => {
    const onPress = jest.fn();
    const renderIcon = jest.fn((color: string) => (
      <Icon name="xLg" color={color} />
    ));
    await withTheme(
      <IconButton
        aria-label="Kapat"
        renderIcon={renderIcon}
        onPress={onPress}
        size={36}
      />
    );
    const button = screen.getByRole("button", { name: "Kapat" });
    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalled();
    expect(renderIcon).toHaveBeenCalledWith("#091122", false);
    expect(button.props.hitSlop).toBe(4);
  });

  it.each(["secondary", "outline", "solid", "accent", "danger"] as const)(
    "draws %s",
    async (variant) => {
      await withTheme(
        <IconButton
          variant={variant}
          aria-label="Sil"
          renderIcon={(c) => <Icon name="xLg" color={c} />}
        />
      );
      expect(screen.getByRole("button", { name: "Sil" })).toBeOnTheScreen();
    }
  );

  it.each(["light", "dark"] as const)(
    "draws a white icon on the accent fill in %s",
    async (scheme) => {
      const renderIcon = jest.fn((c: string) => <Icon name="xLg" color={c} />);
      await withTheme(
        <IconButton
          variant="accent"
          aria-label="Sepete ekle"
          renderIcon={renderIcon}
        />,
        scheme
      );
      expect(renderIcon).toHaveBeenCalledWith("#ffffff", false);
    }
  );

  it("is disabled in the disabled colours", async () => {
    const renderIcon = jest.fn((c: string) => <Icon name="xLg" color={c} />);
    await withTheme(
      <IconButton
        aria-label="Sil"
        isDisabled
        renderIcon={renderIcon}
        color="dangerFg"
      />
    );
    expect(screen.getByRole("button", { name: "Sil" })).toBeDisabled();
    expect(renderIcon).toHaveBeenCalledWith("#a1211b", false);
  });
});

describe("Labels", () => {
  const Probe = () => {
    const labels = useLabels();
    return (
      <Text>{`${labels.close} · ${labels.stepOf(2, 4)} · ${labels.ratingOf(4, 5)} · ${labels.characterCount(3, 280)}`}</Text>
    );
  };

  it("default to Turkish and can be changed", async () => {
    await render(<Probe />);
    expect(
      screen.getByText("Kapat · Adım 2 / 4 · 5 üzerinden 4 · 3 / 280")
    ).toBeOnTheScreen();
    await render(
      <LabelsProvider labels={{ close: "Vazgeç" }}>
        <Probe />
      </LabelsProvider>
    );
    expect(screen.getByText(/^Vazgeç/)).toBeOnTheScreen();
    expect(DEFAULT_LABELS.clear).toBe("Temizle");
  });

  it("names a spinner", async () => {
    await render(<Spinner aria-label="Ödeme işleniyor" size="large" />);
    expect(
      screen.getByRole("progressbar", { name: "Ödeme işleniyor" })
    ).toBeOnTheScreen();
  });
});
