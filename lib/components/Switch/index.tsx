import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import { Animated, Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { joinHint } from "../../helpers/field.helper";
import { useTheme } from "../../theme/ThemeProvider";
import { ChoiceText } from "../Checkbox";
import createStyles, { THUMB_TRAVEL } from "./styles";

export type SwitchProps = {
  /** The text before the switch; also its accessible name. */
  label: string;
  isChecked: boolean;
  onChange: (isChecked: boolean) => void;
  /** A line under the label. */
  hint?: string;
  /** Under the label in the danger colour; announced with the label. */
  error?: string;
  isDisabled?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** An on/off setting that applies at once: label first, the switch at the end of the row. */
export const Switch = ({
  label,
  isChecked,
  onChange,
  hint,
  error,
  isDisabled = false,
  testID,
  style,
}: SwitchProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const [position] = useState(() => new Animated.Value(isChecked ? 1 : 0));

  useEffect(() => {
    Animated.timing(position, {
      toValue: isChecked ? 1 : 0,
      duration: theme.motion.fast,
      useNativeDriver: true,
    }).start();
  }, [isChecked, position, theme.motion.fast]);

  const trackRole = isDisabled
    ? "bgDisabled"
    : isChecked
      ? "primary"
      : "borderControl";

  return (
    <Pressable
      role="switch"
      aria-label={label}
      aria-checked={isChecked}
      aria-disabled={isDisabled}
      accessibilityHint={joinHint(error, hint)}
      disabled={isDisabled}
      onPress={() => onChange(!isChecked)}
      testID={testID}
      style={[styles.row, style]}
    >
      <ChoiceText
        label={label}
        hint={hint}
        error={error}
        isDisabled={isDisabled}
      />
      <View
        style={[
          styles.track,
          { backgroundColor: theme.color[trackRole] },
          {
            borderColor:
              theme.color[error && !isDisabled ? "dangerSolid" : trackRole],
          },
        ]}
      >
        <Animated.View
          style={[
            styles.thumb,
            {
              backgroundColor:
                theme.color[
                  isDisabled
                    ? "textDisabled"
                    : isChecked
                      ? "onPrimary"
                      : "bgSurface"
                ],
              transform: [
                {
                  translateX: position.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, THUMB_TRAVEL],
                  }),
                },
              ],
            },
          ]}
        />
      </View>
    </Pressable>
  );
};
