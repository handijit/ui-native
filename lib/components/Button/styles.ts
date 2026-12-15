import { StyleSheet } from "react-native";

import type { Size } from "../../types/common";
import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme, size: Size) =>
  StyleSheet.create({
    button: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.space[2],
      paddingHorizontal: size === "small" ? theme.space[3] : theme.space[5],
      borderRadius: theme.radius.box,
    },
    fullWidth: { alignSelf: "stretch" },
    reason: { marginTop: theme.space[1], textAlign: "center" },
  });

export default createStyles;
