import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { groupThousands } from "../../helpers/money.helper";
import { Icon } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type RatingProps = {
  /** 0 to `max`; a fraction fills part of a star (4.5). */
  value: number;
  /** Stars (default 5). */
  max?: number;
  /** How many ratings it is made of, shown as "(128)". */
  count?: number;
  size?: "sm" | "md";
  /** The accessible name (default `labels.ratingOf(value, max)`). */
  "aria-label"?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** A read-only star rating, read as one image ("5 üzerinden 4"). */
export const Rating = ({
  value,
  max = 5,
  count,
  size = "sm",
  "aria-label": ariaLabel,
  testID,
  style,
}: RatingProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const star = size === "sm" ? 16 : 20;
  const shown = Math.round(Math.min(max, Math.max(0, value)) * 10) / 10;
  return (
    <View
      accessible
      role="img"
      aria-label={ariaLabel ?? labels.ratingOf(shown, max)}
      testID={testID}
      style={[styles.row, style]}
    >
      {Array.from({ length: max }, (_, index) => {
        const fill = Math.min(1, Math.max(0, shown - index));
        return (
          <View key={index} style={{ width: star, height: star }}>
            <Icon name="star" size={star} color={theme.color.favorite} />
            {fill > 0 ? (
              <View style={[styles.fill, { width: star * fill }]}>
                <Icon
                  name="starFill"
                  size={star}
                  color={theme.color.favorite}
                />
              </View>
            ) : null}
          </View>
        );
      })}
      {count === undefined ? null : (
        <Text variant="small" color="text2" style={styles.count}>
          {`(${groupThousands(String(count))})`}
        </Text>
      )}
    </View>
  );
};
