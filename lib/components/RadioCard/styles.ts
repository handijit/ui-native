import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[3],
      minHeight: theme.control.md,
      borderRadius: theme.radius.box,
    },
    media: { flexShrink: 0 },
    text: { flex: 1, gap: theme.space[1] },
  });

export default createStyles;
