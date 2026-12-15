import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    bar: {
      backgroundColor: theme.color.bgSurface,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.color.border,
    },
    flat: { borderBottomWidth: 0 },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[1],
      minHeight: 56,
      paddingHorizontal: theme.space[2],
    },
    title: { flex: 1, paddingHorizontal: theme.space[2] },
    actions: { flexDirection: "row", alignItems: "center" },
  });

export default createStyles;
