import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    root: { flex: 1 },
    stack: {
      position: "absolute",
      left: theme.space[4],
      right: theme.space[4],
      gap: theme.space[2],
      pointerEvents: "box-none",
    },
    toast: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[3],
      minHeight: 52,
      paddingLeft: theme.space[4],
      paddingRight: theme.space[1],
      paddingVertical: theme.space[1],
      borderRadius: theme.radius.box,
      borderWidth: 1,
    },
    message: { flex: 1, paddingVertical: theme.space[2] },
    action: {
      minHeight: 44,
      justifyContent: "center",
      paddingHorizontal: theme.space[2],
    },
  });

export default createStyles;
