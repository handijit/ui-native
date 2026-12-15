import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type TotalsListItem = {
  /** The label: "Ara toplam", "İskonto", "KDV (%20)". */
  term: string;
  /** The amount, already formatted by the app ("1.234,56 TL", "-120,00 TL", "Ücretsiz"). */
  description: string;
  /** The grand total: emphasised below a rule. Usually one row. */
  isTotal?: boolean;
  /** A deduction, drawn in the danger colour; defaults to on when the amount starts with a minus. */
  isNegative?: boolean;
};

export type TotalsListProps = {
  items: TotalsListItem[];
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

const MINUS = /^[-−]/;

/** Label → amount rows of a cart, an order or an invoice; amounts line up in tabular figures. */
export const TotalsList = ({
  items,
  testID,
  style,
}: TotalsListProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <View role="list" testID={testID} style={[styles.list, style]}>
      {items.map(({ term, description, isTotal = false, isNegative }) => {
        const negative = isNegative ?? MINUS.test(description);
        return (
          <View
            key={term}
            role="listitem"
            accessible
            aria-label={`${term}, ${description}`}
            style={[styles.row, isTotal && styles.total]}
          >
            <Text
              variant={isTotal ? "title5" : "body"}
              color={isTotal ? "text" : "text2"}
              style={styles.term}
            >
              {term}
            </Text>
            <Text
              variant={isTotal ? "title4" : "body"}
              weight={isTotal ? "bold" : "medium"}
              color={negative ? "dangerFg" : "text"}
              numberOfLines={1}
              style={styles.amount}
            >
              {description}
            </Text>
          </View>
        );
      })}
    </View>
  );
};
