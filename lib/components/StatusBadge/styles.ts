import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    badge: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      gap: 6,
      minHeight: 24,
      paddingHorizontal: theme.space[2],
      borderRadius: theme.radius.pill,
    },
    dot: { width: 6, height: 6, borderRadius: 3 },
  });

export default createStyles;
