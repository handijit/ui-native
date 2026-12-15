import type { ReactElement } from "react";
import { TextInput, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { textStyle } from "../../theme/text-style";
import { useTheme } from "../../theme/ThemeProvider";
import { IconButton } from "../IconButton";
import createStyles from "./styles";

export type MessageComposerProps = {
  value: string;
  onChange: (value: string) => void;
  /** Sends the trimmed text; the app clears `value` when it has taken it. */
  onSubmit: (text: string) => void;
  /** Shows the attach button (labels.attach); the app opens its picker. */
  onAttach?: () => void;
  /** Replaces labels.messagePlaceholder ("Mesaj yazın"). */
  placeholder?: string;
  maxLength?: number;
  /** Nothing can be written or sent (a closed conversation). */
  isDisabled?: boolean;
  /** A message is on its way: send waits. */
  isBusy?: boolean;
  /** Pads the bar above the home indicator (default on). */
  hasSafeAreaBottom?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** The bar under a conversation: an optional attach button, a growing input in a pill, send. */
export const MessageComposer = ({
  value,
  onChange,
  onSubmit,
  onAttach,
  placeholder,
  maxLength,
  isDisabled = false,
  isBusy = false,
  hasSafeAreaBottom = true,
  testID,
  style,
}: MessageComposerProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const insets = useSafeAreaInsets();
  const text = value.trim();
  const canSend = text.length > 0 && !isDisabled && !isBusy;
  return (
    <View
      testID={testID}
      style={[
        styles.bar,
        {
          paddingBottom:
            theme.space[2] + (hasSafeAreaBottom ? insets.bottom : 0),
        },
        style,
      ]}
    >
      {onAttach ? (
        <IconButton
          aria-label={labels.attach}
          onPress={onAttach}
          isDisabled={isDisabled}
          color={isDisabled ? undefined : "text2"}
          renderIcon={(color) => (
            <Icon name="paperclip" size={22} color={color} />
          )}
        />
      ) : null}
      <View style={styles.pill}>
        <TextInput
          value={value}
          onChangeText={onChange}
          multiline
          editable={!isDisabled}
          maxLength={maxLength}
          placeholder={placeholder ?? labels.messagePlaceholder}
          placeholderTextColor={theme.color.text3}
          aria-label={labels.message}
          aria-disabled={isDisabled}
          maxFontSizeMultiplier={2}
          selectionColor={theme.color.primary}
          style={[
            textStyle(theme, "body"),
            styles.input,
            { color: theme.color[isDisabled ? "textDisabled" : "text"] },
          ]}
        />
      </View>
      <IconButton
        aria-label={labels.send}
        variant="solid"
        isDisabled={!canSend}
        onPress={() => onSubmit(text)}
        renderIcon={(color) => <Icon name="arrowUp" size={20} color={color} />}
        style={styles.send}
      />
    </View>
  );
};
