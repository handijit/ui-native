import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: { flexDirection: "row", alignItems: "center", gap: 2 },
    // The filled star is cut to the fraction, over the outline.
    fill: {
      position: "absolute",
      top: 0,
      left: 0,
      bottom: 0,
      overflow: "hidden",
    },
    count: { marginStart: theme.space[1] },
  });

export default createStyles;
