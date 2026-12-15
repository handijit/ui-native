import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: { flexDirection: "row", gap: theme.space[3] },
    rail: { width: 20, alignItems: "center" },
    dot: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 2,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.color.bgSurface,
    },
    current: { width: 8, height: 8, borderRadius: 4 },
    line: {
      flex: 1,
      width: 2,
      marginVertical: 2,
      backgroundColor: theme.color.border,
    },
    body: { flex: 1, gap: 2, paddingBottom: theme.space[5] },
    last: { paddingBottom: 0 },
    head: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: theme.space[3],
    },
    title: { flex: 1 },
    time: { fontVariant: ["tabular-nums"] },
  });

export default createStyles;
