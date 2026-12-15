import type { ReactElement } from "react";
import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { useColorScheme } from "react-native";

import type { Brand, BrandMark, SchemePreference, Theme } from "../types/theme";
import { createTheme, resolveMarks } from "./create-theme";

const ThemeContext = createContext<Theme | null>(null);

export type ThemeProviderProps = {
  children: ReactNode;
  /** `system` (default) follows the device; the app stores the person's choice and passes it here. */
  scheme?: SchemePreference;
  /** The app's brand over the Han Dijit defaults. Keep the object stable (module constant). */
  brand?: Brand;
};

/** Gives every component below it the theme of the current colour scheme. */
export const ThemeProvider = ({
  children,
  scheme = "system",
  brand,
}: ThemeProviderProps): ReactElement => {
  const device = useColorScheme();
  const resolved =
    scheme === "system" ? (device === "dark" ? "dark" : "light") : scheme;
  const theme = useMemo(() => createTheme(resolved, brand), [resolved, brand]);
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};

/** The current theme; outside a provider, the Han Dijit light theme. */
export const useTheme = (): Theme => useContext(ThemeContext) ?? DEFAULT_THEME;

const DEFAULT_THEME = createTheme("light");

/**
 * The brand's marks in the current scheme, typed by their names: pass the marks of a brand declared
 * with `satisfies Brand` (`useMarks(BRAND.marks).logoOrange` is a `string`, a mistyped name does not
 * compile). Keep the object stable (module constant).
 */
export const useMarks = <M extends string>(
  marks: Readonly<Record<M, BrandMark>>
): Readonly<Record<M, string>> => {
  const { scheme } = useTheme();
  return useMemo(() => resolveMarks(marks, scheme), [marks, scheme]);
};
