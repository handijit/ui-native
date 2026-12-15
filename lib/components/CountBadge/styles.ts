import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    bubble: {
      minWidth: 20,
      height: 20,
      paddingHorizontal: 6,
      borderRadius: theme.radius.pill,
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "flex-start",
    },
    text: { fontSize: 11, lineHeight: 14 },
  });

export default createStyles;
