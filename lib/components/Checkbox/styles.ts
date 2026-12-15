import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: theme.space[3],
      minHeight: theme.control.md,
      paddingVertical: theme.space[2] + 1,
    },
    // Only the box is drawn: it centres in a 44-point square target.
    boxOnly: {
      minWidth: theme.control.md,
      alignItems: "center",
      justifyContent: "center",
    },
    box: {
      width: 22,
      height: 22,
      borderWidth: 1.5,
      borderRadius: theme.radius.xs,
      alignItems: "center",
      justifyContent: "center",
    },
    text: { flex: 1, gap: theme.space[1] },
  });

export default createStyles;
