import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    empty: {
      alignItems: "center",
      gap: theme.space[3],
      paddingHorizontal: theme.space[6],
      paddingVertical: theme.space[8],
    },
    icon: {
      width: 56,
      height: 56,
      borderRadius: 28,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.color.bgInset,
      marginBottom: theme.space[1],
    },
    iconError: { backgroundColor: theme.color.dangerBg },
    actions: {
      alignItems: "center",
      gap: theme.space[2],
      marginTop: theme.space[2],
    },
  });

export default createStyles;
