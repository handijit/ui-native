import type { ReactElement, ReactNode } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { joinHint } from "../../helpers/field.helper";
import { useTheme } from "../../theme/ThemeProvider";
import { RadioMark } from "../Radio";
import { useRadioGroup } from "../RadioGroup/context";
import { Text } from "../Text";
import createStyles from "./styles";

export type RadioCardProps = {
  value: string;
  title: string;
  /** A line or two under the title (price, delivery time). */
  description?: string;
  /** An image or icon at the start of the card; decorative. */
  media?: ReactNode;
  /** Outside a `RadioGroup`: whether it is chosen. Inside, the group decides. */
  isSelected?: boolean;
  /** Outside a `RadioGroup`: called with `value` on press. */
  onChange?: (value: string) => void;
  isDisabled?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** A selectable card, one of a `RadioGroup` (a plan, a delivery option). */
export const RadioCard = ({
  value,
  title,
  description,
  media,
  isSelected: ownSelected = false,
  onChange: ownChange,
  isDisabled: ownDisabled = false,
  testID,
  style,
}: RadioCardProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const group = useRadioGroup();
  const isSelected = group ? group.value === value : ownSelected;
  const isDisabled = ownDisabled || Boolean(group?.isDisabled);
  const isInvalid = Boolean(group?.isInvalid);
  const select = group?.onChange ?? ownChange;
  return (
    <Pressable
      role="radio"
      aria-label={title}
      aria-checked={isSelected}
      aria-disabled={isDisabled}
      accessibilityHint={joinHint(group?.hint, description)}
      disabled={isDisabled}
      onPress={() => select?.(value)}
      testID={testID}
      style={({ pressed }) => [
        styles.card,
        {
          borderWidth: isSelected ? 2 : 1,
          padding: theme.space[4] - (isSelected ? 1 : 0),
          borderColor:
            theme.color[
              isDisabled
                ? "border"
                : isInvalid
                  ? "dangerSolid"
                  : isSelected
                    ? "primary"
                    : "borderStrong"
            ],
          backgroundColor:
            theme.color[
              isDisabled
                ? "bgDisabled"
                : isSelected || pressed
                  ? "primarySoft"
                  : "bgSurface"
            ],
        },
        style,
      ]}
    >
      {media ? (
        <View
          style={styles.media}
          aria-hidden
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {media}
        </View>
      ) : null}
      <View style={styles.text}>
        <Text variant="title5" color={isDisabled ? "textDisabled" : "text"}>
          {title}
        </Text>
        {description ? (
          <Text variant="small" color={isDisabled ? "textDisabled" : "text2"}>
            {description}
          </Text>
        ) : null}
      </View>
      <RadioMark
        theme={theme}
        isChecked={isSelected}
        isDisabled={isDisabled}
        isInvalid={isInvalid}
      />
    </Pressable>
  );
};
