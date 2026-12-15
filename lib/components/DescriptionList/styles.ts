import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    list: { gap: theme.space[3] },
    stacked: { gap: 2 },
    row: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: theme.space[4],
    },
    term: { flexShrink: 1 },
    end: { flexShrink: 1, textAlign: "right", fontVariant: ["tabular-nums"] },
  });

export default createStyles;
