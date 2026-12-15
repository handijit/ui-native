import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    badge: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      gap: theme.space[1],
      minHeight: 22,
      paddingHorizontal: theme.space[2],
      borderRadius: theme.radius.xs,
      borderWidth: 1,
    },
    pill: { borderRadius: theme.radius.pill },
  });

export default createStyles;
