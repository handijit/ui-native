import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignSelf: "flex-start",
      marginStart: -theme.space[2],
    },
    star: {
      width: 44,
      height: 44,
      alignItems: "center",
      justifyContent: "center",
    },
  });

export default createStyles;
