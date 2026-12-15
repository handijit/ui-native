import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    progress: { gap: theme.space[2] },
    head: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: theme.space[3],
    },
    track: {
      overflow: "hidden",
      borderRadius: theme.radius.pill,
      backgroundColor: theme.color.bgInset,
    },
    fill: { height: "100%", borderRadius: theme.radius.pill },
    value: { fontVariant: ["tabular-nums"] },
  });

export default createStyles;
