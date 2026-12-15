import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { Input } from "../Input";
import type { InputProps } from "../Input";
import { Text } from "../Text";
import createStyles from "./styles";

export type TextareaProps = Omit<
  InputProps,
  | "type"
  | "multiline"
  | "iconStart"
  | "suffix"
  | "isClearable"
  | "onClear"
  | "style"
> & {
  /** The visible height in lines (default 4); the field grows with its text. */
  rows?: number;
  /** Shows "12 / 280" under the field when `maxLength` is set (default true). */
  hasCounter?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** A several-line text field with an optional character counter. */
export const Textarea = ({
  rows = 4,
  hasCounter = true,
  maxLength,
  value,
  style,
  ...rest
}: TextareaProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const lineHeight = theme.type.body.lineHeight;
  return (
    <View style={[styles.root, style]}>
      <Input
        {...rest}
        multiline
        value={value}
        maxLength={maxLength}
        style={{ minHeight: rows * lineHeight + theme.space[4] }}
      />
      {hasCounter && maxLength !== undefined ? (
        <Text variant="small" color="text3" align="right">
          {labels.characterCount(value?.length ?? 0, maxLength)}
        </Text>
      ) : null}
    </View>
  );
};
