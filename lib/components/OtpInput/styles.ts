import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: { flexDirection: "row", gap: theme.space[2], alignSelf: "flex-start" },
    box: {
      width: 44,
      borderRadius: theme.radius.box,
      alignItems: "center",
      justifyContent: "center",
    },
    // The real field lies over the boxes: a tap anywhere focuses it.
    input: { ...StyleSheet.absoluteFill, textAlign: "center", opacity: 0.02 },
  });

export default createStyles;
