import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: { flexDirection: "row" },
    mineRow: { justifyContent: "flex-end" },
    bubble: {
      maxWidth: "80%",
      gap: 2,
      paddingHorizontal: theme.space[3],
      paddingVertical: theme.space[2],
      borderRadius: theme.radius.lg,
    },
    mine: {
      backgroundColor: theme.color.primary,
      borderBottomRightRadius: theme.radius.xs,
    },
    theirs: {
      backgroundColor: theme.color.bgSurface,
      borderWidth: 1,
      borderColor: theme.color.border,
      borderBottomLeftRadius: theme.radius.xs,
    },
    meta: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: theme.space[1],
    },
  });

export default createStyles;
