import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    list: { gap: theme.space[2] },
    row: {
      flexDirection: "row",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: theme.space[4],
    },
    total: {
      marginTop: theme.space[1],
      paddingTop: theme.space[3],
      borderTopWidth: 1,
      borderTopColor: theme.color.border,
    },
    term: { flexShrink: 1 },
    amount: { flexShrink: 0, fontVariant: ["tabular-nums"] },
  });

export default createStyles;
