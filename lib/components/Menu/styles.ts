import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

export const ITEM_HEIGHT = 48;

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    menu: {
      position: "absolute",
      minWidth: 200,
      maxWidth: 320,
      paddingVertical: theme.space[1],
      borderRadius: theme.radius.md,
      borderWidth: 1,
      borderColor: theme.color.border,
      backgroundColor: theme.color.bgOverlay,
    },
    unplaced: { opacity: 0 },
    item: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[3],
      minHeight: ITEM_HEIGHT,
      paddingHorizontal: theme.space[4],
    },
    pressed: { backgroundColor: theme.color.bgInset },
  });

export default createStyles;
