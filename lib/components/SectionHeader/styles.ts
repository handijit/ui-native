import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: theme.space[3],
      minHeight: 44,
    },
    text: { flex: 1, gap: 2 },
  });

export default createStyles;
