import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    wrap: { flexDirection: "row", flexWrap: "wrap", gap: theme.space[2] },
    row: { flexDirection: "row", gap: theme.space[2] },
    // Percentage cells with half the gap on each side, so the tiles stay equal.
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      margin: -theme.space[1],
    },
    cell: { padding: theme.space[1] },
  });

export default createStyles;
