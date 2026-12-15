import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[3],
      minHeight: 56,
      paddingHorizontal: theme.space[4],
      paddingVertical: theme.space[3],
      backgroundColor: theme.color.bgSurface,
    },
    pressed: { backgroundColor: theme.color.bgInset },
    icon: {
      width: 36,
      height: 36,
      borderRadius: theme.radius.sm,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.color.bgInset,
    },
    iconDanger: { backgroundColor: theme.color.dangerBg },
    body: { flex: 1, gap: 2 },
    trailing: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[2],
      flexShrink: 0,
      maxWidth: "50%",
    },
  });

export default createStyles;
