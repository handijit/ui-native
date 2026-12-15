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
    circle: {
      width: 22,
      height: 22,
      borderRadius: theme.radius.pill,
      alignItems: "center",
      justifyContent: "center",
    },
    dot: { width: 10, height: 10, borderRadius: theme.radius.pill },
  });

export default createStyles;
