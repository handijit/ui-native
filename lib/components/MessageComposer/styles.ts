import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    bar: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: theme.space[2],
      paddingHorizontal: theme.space[3],
      paddingVertical: theme.space[2],
      backgroundColor: theme.color.bgSurface,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: theme.color.border,
    },
    pill: {
      flex: 1,
      minHeight: 44,
      justifyContent: "center",
      paddingHorizontal: theme.space[4],
      borderRadius: 22,
      borderWidth: 1,
      borderColor: theme.color.borderControl,
      backgroundColor: theme.color.bgSurface,
    },
    input: {
      maxHeight: 120,
      paddingTop: theme.space[2] + 2,
      paddingBottom: theme.space[2] + 2,
      paddingHorizontal: 0,
      textAlignVertical: "center",
    },
    send: { borderRadius: 22 },
  });

export default createStyles;
