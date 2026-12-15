import type { ReactElement } from "react";

import { useLabels } from "../../labels/LabelsProvider";
import { Input } from "../Input";
import type { InputProps } from "../Input";

export type SearchFieldProps = Omit<
  InputProps,
  | "type"
  | "iconStart"
  | "isClearable"
  | "value"
  | "onChangeText"
  | "onSubmitEditing"
  | "aria-label"
> & {
  /** The accessible name (default `labels.search`); a search box shows no label. */
  label?: string;
  query: string;
  onQueryChange: (query: string) => void;
  /** The keyboard's search key. */
  onSubmit?: (query: string) => void;
};

/** A search box: search icon, clear button, the keyboard's search key submits. */
export const SearchField = ({
  label,
  query,
  onQueryChange,
  onSubmit,
  ...rest
}: SearchFieldProps): ReactElement => {
  const labels = useLabels();
  return (
    <Input
      role="searchbox"
      returnKeyType="search"
      autoCorrect={false}
      placeholder={label ?? labels.search}
      {...rest}
      aria-label={label ?? labels.search}
      iconStart="search"
      isClearable
      value={query}
      onChangeText={onQueryChange}
      onSubmitEditing={() => onSubmit?.(query)}
    />
  );
};
