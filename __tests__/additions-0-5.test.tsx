import { fireEvent, render, screen } from "@testing-library/react-native";
import type { ReactElement } from "react";

import { Checkbox, EmptyState, ThemeProvider } from "../lib";
import type { IconName } from "../lib";
import { ICON_PATHS } from "../lib/icons/paths.generated";

const withTheme = async (element: ReactElement) =>
  await render(<ThemeProvider>{element}</ThemeProvider>);

const flat = (style: unknown): Record<string, unknown> =>
  Object.assign({}, ...[style].flat(Infinity as 1).filter(Boolean));

describe("Checkbox isLabelHidden", () => {
  it("keeps the name, draws no text and keeps a 44-point target", async () => {
    const onChange = jest.fn();
    await withTheme(
      <Checkbox
        label="Ürünü seç: Kışlık mont"
        isLabelHidden
        isChecked={false}
        onChange={onChange}
        testID="select"
      />
    );
    const box = screen.getByRole("checkbox", {
      name: "Ürünü seç: Kışlık mont",
    });
    expect(screen.queryByText("Ürünü seç: Kışlık mont")).toBeNull();
    const style = flat(screen.getByTestId("select").props.style);
    expect(style.minWidth).toBe(44);
    expect(style.minHeight).toBe(44);
    await fireEvent.press(box);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("still draws the hint and the error", async () => {
    await withTheme(
      <Checkbox
        label="Ürünü seç"
        isLabelHidden
        hint="Stokta 2 adet"
        error="Stokta yok"
        isChecked
        onChange={jest.fn()}
        testID="select"
      />
    );
    expect(screen.queryByText("Ürünü seç")).toBeNull();
    expect(screen.getByText("Stokta 2 adet")).toBeOnTheScreen();
    expect(
      screen.getByText("Stokta yok", { includeHiddenElements: true })
    ).toBeOnTheScreen();
    expect(flat(screen.getByTestId("select").props.style).minWidth).toBe(
      undefined
    );
  });
});

describe("EmptyState commerce icons", () => {
  const ICONS: IconName[] = [
    "cart",
    "box",
    "heart",
    "bell",
    "chat",
    "geoAlt",
    "creditCard",
    "receipt",
  ];

  it.each(ICONS)("draws %s", async (icon) => {
    expect(ICON_PATHS[icon].length).toBeGreaterThan(0);
    await withTheme(<EmptyState icon={icon} title="Sepetiniz boş" />);
    expect(
      screen.getByRole("heading", { name: "Sepetiniz boş" })
    ).toBeOnTheScreen();
  });
});
