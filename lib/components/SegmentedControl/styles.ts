import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    track: {
      flexDirection: "row",
      padding: 2,
      gap: 2,
      borderWidth: 1,
      borderRadius: theme.radius.box,
      backgroundColor: theme.color.bgInset,
    },
    segment: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.space[1],
      paddingHorizontal: theme.space[2],
      borderRadius: theme.radius.box - 2,
    },
  });

export default createStyles;
