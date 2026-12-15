import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    bar: {
      backgroundColor: theme.color.bgSurface,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: theme.color.border,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[3],
      paddingHorizontal: theme.space[4],
      paddingTop: theme.space[3],
      paddingBottom: theme.space[3],
    },
    info: { flex: 1, minWidth: 0 },
    actions: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[2],
    },
    actionsFull: { flex: 1 },
  });

export default createStyles;
