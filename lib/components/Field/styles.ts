import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    field: { gap: theme.space[1] },
    error: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: theme.space[1],
    },
    errorText: { flex: 1 },
  });

export default createStyles;
