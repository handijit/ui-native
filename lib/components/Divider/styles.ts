import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    line: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: theme.color.borderStrong,
    },
    labelled: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[3],
    },
    grow: { flex: 1 },
  });

export default createStyles;
