import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    avatar: {
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      backgroundColor: theme.color.primarySoft,
    },
    ring: { borderWidth: 2, borderColor: theme.color.primary },
    image: { width: "100%", height: "100%" },
  });

export default createStyles;
