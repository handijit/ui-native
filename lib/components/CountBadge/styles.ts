import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

/** The ring width; the ring grows the badge outward so the bubble inside keeps its size. */
const RING = 2;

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
    bubbleRing: {
      minWidth: 20 + RING * 2,
      height: 20 + RING * 2,
      margin: -RING,
      borderWidth: RING,
      borderColor: theme.color.bgSurface,
    },
    dot: {
      width: 10,
      height: 10,
      borderRadius: theme.radius.pill,
      alignSelf: "flex-start",
    },
    dotRing: {
      width: 10 + RING * 2,
      height: 10 + RING * 2,
      margin: -RING,
      borderWidth: RING,
      borderColor: theme.color.bgSurface,
    },
    text: { fontSize: 11, lineHeight: 14 },
  });

export default createStyles;
