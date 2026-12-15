import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    banner: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[2],
      minHeight: 44,
      paddingHorizontal: theme.space[4],
      paddingVertical: theme.space[2],
      backgroundColor: theme.color.warningBg,
      borderBottomWidth: 1,
      borderBottomColor: theme.color.warningLine,
    },
    text: { flex: 1 },
    link: { textDecorationLine: "underline" },
  });

export default createStyles;
