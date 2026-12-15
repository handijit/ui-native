import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    list: {
      flexDirection: "row",
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.color.border,
    },
    scroll: { flexGrow: 0 },
    scrollContent: { paddingHorizontal: theme.space[2] },
    tab: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      minHeight: 48,
      paddingHorizontal: theme.space[3],
      borderBottomWidth: 2,
      borderBottomColor: "transparent",
    },
    equal: { flex: 1 },
    active: { borderBottomColor: theme.color.primary },
    pressed: { backgroundColor: theme.color.bgInset },
    count: {
      minWidth: 20,
      paddingHorizontal: 6,
      borderRadius: theme.radius.pill,
      alignItems: "center",
      backgroundColor: theme.color.bgInset,
    },
    countActive: { backgroundColor: theme.color.primarySoft },
    countText: { fontVariant: ["tabular-nums"] },
  });

export default createStyles;
