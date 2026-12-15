import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    frame: {
      flexDirection: "row",
      alignItems: "stretch",
      alignSelf: "flex-start",
      borderWidth: 1,
      borderRadius: theme.radius.box,
      overflow: "hidden",
    },
    button: { width: 44, alignItems: "center", justifyContent: "center" },
    value: {
      minWidth: 48,
      justifyContent: "center",
      paddingHorizontal: theme.space[1],
    },
    number: { fontVariant: ["tabular-nums"] },
  });

export default createStyles;
