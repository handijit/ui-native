import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    trigger: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[2],
    },
    value: { flex: 1 },
    option: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[2],
      paddingHorizontal: theme.space[3],
      paddingVertical: theme.space[2],
      marginHorizontal: -theme.space[3],
      borderRadius: theme.radius.box,
    },
    empty: { paddingVertical: theme.space[4] },
  });

export default createStyles;
