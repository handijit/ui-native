import type { ReactElement } from "react";
import { ScrollView, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { joinHint } from "../../helpers/field.helper";
import type { FieldChildProps } from "../../helpers/field.helper";
import type { IconName } from "../../icons/Icon";
import { useTheme } from "../../theme/ThemeProvider";
import { Chip } from "../Chip";
import type { ChipSize } from "../Chip";
import createStyles from "./styles";

export type ChipOption<T extends string = string> = {
  value: T;
  label: string;
  icon?: IconName;
  /** "Tümü (6)". */
  count?: number;
  isDisabled?: boolean;
};

type BaseProps<T extends string> = Partial<FieldChildProps> & {
  /** Up to seven options, all on screen (TASARIM §5); more go in a `Select`. */
  options: ReadonlyArray<ChipOption<T>>;
  /** The group's accessible name ("Sıralama"); `Field`'s `aria-label` takes its place. */
  label: string;
  size?: ChipSize;
  /** `wrap` (default) onto lines; `scroll` one swipeable line (a filter strip); `grid` equal tiles. */
  layout?: "wrap" | "scroll" | "grid";
  /** Tiles per row in the `grid` layout (default 3). */
  columns?: number;
  /** Every chip at once; `ChipOption.isDisabled` disables one. */
  isDisabled?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

type SingleProps<T extends string> = BaseProps<T> & {
  isMultiple?: false;
  value: T | null;
  /** Pressing the chosen chip again gives `null`: the choice can be undone. */
  onChange: (value: T | null) => void;
};

type MultipleProps<T extends string> = BaseProps<T> & {
  isMultiple: true;
  value: ReadonlyArray<T>;
  onChange: (value: T[]) => void;
};

export type ChipGroupProps<T extends string = string> =
  SingleProps<T> | MultipleProps<T>;

/** A choice of a few options in one tap: single (radios) or several (checkboxes). */
export const ChipGroup = <T extends string = string>(
  props: ChipGroupProps<T>
): ReactElement => {
  const {
    options,
    label,
    size = "md",
    layout = "wrap",
    columns = 3,
    isDisabled = false,
    "aria-label": ariaLabel,
    accessibilityHint,
    testID,
    style,
  } = props;
  const theme = useTheme();
  const styles = createStyles(theme);
  const name = ariaLabel ?? label;
  // A screen reader does not stop on the group: each chip carries its name and error.
  const groupHint = joinHint(`${name}.`, accessibilityHint);

  const isChosen = (value: T): boolean =>
    props.isMultiple ? props.value.includes(value) : props.value === value;
  const toggle = (value: T): void => {
    if (props.isMultiple) {
      const next = options
        .map((option) => option.value)
        .filter((v) =>
          v === value ? !props.value.includes(v) : props.value.includes(v)
        );
      props.onChange(next);
    } else {
      props.onChange(props.value === value ? null : value);
    }
  };

  const chips = options.map((option) => (
    <View
      key={option.value}
      style={
        layout === "grid" ? [styles.cell, { width: `${100 / columns}%` }] : null
      }
    >
      <Chip
        role={props.isMultiple ? "checkbox" : "radio"}
        icon={option.icon}
        count={option.count}
        size={size}
        shape={layout === "grid" ? "tile" : "chip"}
        isSelected={isChosen(option.value)}
        accessibilityHint={groupHint}
        isDisabled={isDisabled || option.isDisabled}
        onPress={() => toggle(option.value)}
      >
        {option.label}
      </Chip>
    </View>
  ));

  return (
    <View
      role={props.isMultiple ? "group" : "radiogroup"}
      aria-label={name}
      aria-disabled={isDisabled}
      testID={testID}
      style={style}
    >
      {layout === "scroll" ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.row}
        >
          {chips}
        </ScrollView>
      ) : (
        <View style={layout === "grid" ? styles.grid : styles.wrap}>
          {chips}
        </View>
      )}
    </View>
  );
};
