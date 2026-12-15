import type { ReactElement } from "react";
import { useEffect, useMemo, useState } from "react";
import { AccessibilityInfo, Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { fieldBox } from "../../helpers/field.helper";
import type { FieldChildProps } from "../../helpers/field.helper";
import { matchesSearch } from "../../helpers/search.helper";
import { Icon } from "../../icons/Icon";
import type { IconName } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { BottomSheet } from "../BottomSheet";
import { SearchField } from "../SearchField";
import type { SelectOption } from "../Select";
import { Text } from "../Text";
import createStyles from "./styles";

export type ComboboxOption<T extends string = string> = SelectOption<T> & {
  /** A second line (a code, a number); the search looks in it too. */
  description?: string;
};

export type ComboboxProps<T extends string = string> =
  Partial<FieldChildProps> & {
    /** A long list (81 provinces, a district list): the sheet filters it as the user types. */
    options: ReadonlyArray<ComboboxOption<T>>;
    /** `null` shows the placeholder. */
    value: T | null;
    onChange: (value: T) => void;
    /** The sheet's title and the accessible name; `Field`'s `aria-label` takes its place as the name. */
    label: string;
    /** Shown while nothing is chosen (default `labels.selectPlaceholder`). */
    placeholder?: string;
    /** The search box's placeholder and name (default `labels.search`). */
    searchPlaceholder?: string;
    /** Shown and announced when nothing matches (default `labels.noResults`). */
    emptyMessage?: string;
    /** A built-in icon before the value. */
    icon?: IconName;
    isDisabled?: boolean;
    testID?: string;
    style?: StyleProp<ViewStyle>;
  };

/** How long the typing rests before the result count is announced. */
export const ANNOUNCE_DELAY = 500;

/**
 * A field that opens a bottom sheet with a search box over the options: a `Select` for long lists.
 * The search ignores case the Turkish way and drops marks ("sanliurfa" finds "Şanlıurfa"); the
 * number of results and the chosen option are announced as the list changes.
 */
export const Combobox = <T extends string = string>({
  options,
  value,
  onChange,
  label,
  placeholder,
  searchPlaceholder,
  emptyMessage,
  icon,
  isDisabled = false,
  "aria-label": ariaLabel,
  accessibilityHint,
  "aria-invalid": isInvalid = false,
  testID,
  style,
}: ComboboxProps<T>): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const [isOpen, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const chosen = options.find((option) => option.value === value);
  const shown = chosen?.label ?? placeholder ?? labels.selectPlaceholder;
  const textColor = isDisabled ? "textDisabled" : chosen ? "text" : "text3";
  const empty = emptyMessage ?? labels.noResults;

  const visible = useMemo(
    () =>
      options.filter(
        (option) =>
          matchesSearch(option.label, query) ||
          (option.description !== undefined &&
            matchesSearch(option.description, query))
      ),
    [options, query]
  );

  const count = visible.length;
  const announcement =
    count === 0
      ? empty
      : [
          labels.resultCount(count),
          chosen ? `${chosen.label} ${labels.selected}` : undefined,
        ]
          .filter(Boolean)
          .join(", ");

  useEffect(() => {
    if (!isOpen) return undefined;
    const timer = setTimeout(
      () => AccessibilityInfo.announceForAccessibility(announcement),
      ANNOUNCE_DELAY
    );
    return () => clearTimeout(timer);
  }, [isOpen, announcement]);

  const open = (): void => {
    setQuery("");
    setOpen(true);
  };

  const choose = (next: T): void => {
    setOpen(false);
    if (next !== value) onChange(next);
  };

  return (
    <>
      <Pressable
        role="button"
        aria-label={ariaLabel ?? label}
        aria-expanded={isOpen}
        aria-disabled={isDisabled}
        accessibilityValue={{ text: shown }}
        accessibilityHint={accessibilityHint}
        disabled={isDisabled}
        onPress={open}
        testID={testID}
        style={[
          styles.trigger,
          { minHeight: theme.control.md },
          fieldBox(theme, { isFocused: isOpen, isInvalid, isDisabled }),
          style,
        ]}
      >
        {icon ? (
          <Icon
            name={icon}
            size={18}
            color={theme.color[isDisabled ? "textDisabled" : "text3"]}
          />
        ) : null}
        <Text color={textColor} numberOfLines={1} style={styles.value}>
          {shown}
        </Text>
        <Icon
          name="chevronDown"
          size={16}
          color={theme.color[isDisabled ? "textDisabled" : "text2"]}
        />
      </Pressable>
      <BottomSheet
        isOpen={isOpen}
        onClose={() => setOpen(false)}
        title={label}
        toolbar={
          <SearchField
            query={query}
            onQueryChange={setQuery}
            label={searchPlaceholder}
            testID={testID ? `${testID}-search` : undefined}
          />
        }
        testID={testID ? `${testID}-sheet` : undefined}
      >
        {count === 0 ? (
          <Text color="text2" align="center" style={styles.empty}>
            {empty}
          </Text>
        ) : (
          <View role="radiogroup" aria-label={label}>
            {visible.map((option) => {
              const isChosen = option.value === value;
              const isOff = Boolean(option.isDisabled);
              return (
                <Pressable
                  key={option.value}
                  role="radio"
                  aria-label={
                    option.description
                      ? `${option.label}, ${option.description}`
                      : option.label
                  }
                  aria-checked={isChosen}
                  aria-disabled={isOff}
                  disabled={isOff}
                  onPress={() => choose(option.value)}
                  style={({ pressed }) => [
                    styles.option,
                    { minHeight: theme.control.md },
                    (isChosen || pressed) && {
                      backgroundColor: theme.color.primarySoft,
                    },
                  ]}
                >
                  <View style={styles.value}>
                    <Text
                      weight={isChosen ? "semibold" : "regular"}
                      color={
                        isOff
                          ? "textDisabled"
                          : isChosen
                            ? "primaryText"
                            : "text"
                      }
                    >
                      {option.label}
                    </Text>
                    {option.description ? (
                      <Text
                        variant="small"
                        color={isOff ? "textDisabled" : "text2"}
                      >
                        {option.description}
                      </Text>
                    ) : null}
                  </View>
                  {isChosen ? (
                    <Icon
                      name="checkLg"
                      size={18}
                      color={theme.color.primaryText}
                    />
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        )}
      </BottomSheet>
    </>
  );
};
