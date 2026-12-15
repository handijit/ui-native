import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    bar: {
      flexDirection: "row",
      backgroundColor: theme.color.bgSurface,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: theme.color.border,
    },
    tab: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 2,
      minHeight: 52,
      paddingTop: theme.space[2],
      paddingBottom: theme.space[1],
      paddingHorizontal: theme.space[1],
    },
    pressed: { backgroundColor: theme.color.bgInset },
    icon: {
      width: 28,
      height: 26,
      alignItems: "center",
      justifyContent: "center",
    },
    badge: { position: "absolute", top: -4, left: 16 },
    dot: { position: "absolute", top: 0, right: 0 },
  });

export default createStyles;
