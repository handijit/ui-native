import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    inline: { textDecorationLine: "underline" },
    standalone: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      gap: theme.space[1],
      minHeight: 44,
    },
    pressed: { opacity: 0.7 },
  });

export default createStyles;
