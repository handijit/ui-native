import type { ViewStyle } from "react-native";

import type { Theme } from "../types/theme";

/**
 * The dimmed layer behind a dialog or a menu. The tokens have no scrim role yet, so it is the
 * darkest ink of the scheme at partial opacity: `text` in light, `bgInset` in dark.
 */
export const scrimStyle = (theme: Theme): ViewStyle => ({
  backgroundColor:
    theme.scheme === "dark" ? theme.color.bgInset : theme.color.text,
  opacity: theme.scheme === "dark" ? 0.7 : 0.45,
});
