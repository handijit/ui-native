import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    chip: { flexDirection: "row", alignItems: "stretch", overflow: "hidden" },
    tile: { flex: 1 },
    label: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[1],
      paddingHorizontal: theme.space[3],
    },
    tileLabel: { flex: 1, justifyContent: "center" },
    remove: {
      width: 44,
      alignItems: "center",
      justifyContent: "center",
      marginStart: -theme.space[3],
    },
  });

export default createStyles;
