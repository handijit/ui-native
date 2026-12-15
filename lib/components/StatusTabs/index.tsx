import type { ReactElement } from "react";
import type { StyleProp, ViewStyle } from "react-native";

import { Tabs } from "../Tabs";

export type StatusTabItem = {
  id: string;
  label: string;
  /** Every status tab shows its count; `null` reads "–" while it loads. */
  count: number | null;
};

export type StatusTabsProps = {
  /** 2–6 tabs, the last one "Tümü" (TASARIM §3). */
  items: readonly StatusTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  /** Names the tab list ("Sipariş durumları"). */
  "aria-label": string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** A list's counted status tabs: scrollable underline tabs that always show their counts. */
export const StatusTabs = ({
  items,
  activeId,
  onChange,
  "aria-label": label,
  testID,
  style,
}: StatusTabsProps): ReactElement => (
  <Tabs
    items={items}
    activeId={activeId}
    onChange={onChange}
    aria-label={label}
    isScrollable
    testID={testID}
    style={style}
  />
);
