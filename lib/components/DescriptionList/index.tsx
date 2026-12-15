import type { ReactElement, ReactNode } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type DescriptionItem = {
  term: string;
  /** Text, or any node (a Badge, a TextLink); an empty string or null reads "–". */
  description: ReactNode;
};

export type DescriptionListProps = {
  items: DescriptionItem[];
  /** `start` (default): the value under its term. `end`: term at the start, value at the end of one row. */
  valueAlign?: "start" | "end";
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** Term and value rows ("Telefon · 0532 900 00 00"); a screen reader reads each pair as one. */
export const DescriptionList = ({
  items,
  valueAlign = "start",
  testID,
  style,
}: DescriptionListProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  return (
    <View role="list" testID={testID} style={[styles.list, style]}>
      {items.map(({ term, description }) => {
        const value =
          description === "" ||
          description === null ||
          description === undefined
            ? labels.emptyValue
            : description;
        const isText = typeof value === "string" || typeof value === "number";
        return (
          <View
            key={term}
            role="listitem"
            accessible={isText}
            aria-label={isText ? `${term}, ${value}` : undefined}
            style={valueAlign === "end" ? styles.row : styles.stacked}
          >
            <Text variant="small" color="text2" style={styles.term}>
              {term}
            </Text>
            {isText ? (
              <Text style={valueAlign === "end" ? styles.end : undefined}>
                {value}
              </Text>
            ) : (
              value
            )}
          </View>
        );
      })}
    </View>
  );
};
