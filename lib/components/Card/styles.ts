import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      padding: theme.space[4],
      borderRadius: theme.radius.md,
      borderWidth: 1,
      borderColor: theme.color.border,
      backgroundColor: theme.color.bgSurface,
    },
    flush: { padding: 0, overflow: "hidden" },
    selected: {
      borderColor: theme.color.primary,
      backgroundColor: theme.color.primarySoft,
    },
    pressed: { backgroundColor: theme.color.bgInset },
  });

export default createStyles;
