import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { formatPrice } from "../../helpers/money.helper";
import { formatDecimal } from "../../helpers/number.helper";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { BadgeTone } from "../../types/common";
import type { TypeRole } from "../../types/theme";
import { Badge } from "../Badge";
import { Text } from "../Text";

export type PriceSize = "sm" | "md" | "lg" | "xl";

export type PriceProps = {
  /** The amount in minor units (kuruş), an integer: `85000` is "850,00 TL". */
  amountKurus: number;
  /** The earlier price, struck through and read as "eski fiyat"; give it with a discount. */
  originalKurus?: number;
  /**
   * The discount in percent; a badge when above zero. A fraction shows one decimal with a comma
   * (`23.4` → "%23,4", `33.333` → "%33,3"); a whole percent stays "%15".
   */
  discountPercent?: number;
  /** The badge's text (default "%15", "%23,4"). */
  formatDiscount?: (percent: number) => string;
  /** The discount badge's tone (default `success`): a discount is not a problem (TASARIM §7). */
  discountTone?: BadgeTone;
  /** Written after the amount with a space (default labels.currency, "TL"; TASARIM §9). */
  currency?: string;
  size?: PriceSize;
  /** The whole reading for screen readers; by default amount, earlier price and discount. */
  "aria-label"?: string;
  testID?: string;
  /** Layout only (margin, alignment). */
  style?: StyleProp<ViewStyle>;
};

const ROLES: Record<PriceSize, TypeRole> = {
  sm: "small",
  md: "body",
  lg: "title4",
  xl: "title3",
};

/**
 * An amount for display: the counterpart of the web `Price`, but from an integer in kuruş, since
 * Hermes has no full `Intl` and the package formats with its own pure helper.
 */
export const Price = ({
  amountKurus,
  originalKurus,
  discountPercent,
  formatDiscount = (percent) => `%${formatDecimal(percent)}`,
  discountTone = "success",
  currency,
  size = "md",
  "aria-label": label,
  testID,
  style,
}: PriceProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const unit = currency ?? labels.currency;
  const amount = formatPrice(amountKurus, unit);
  const original =
    originalKurus === undefined ? undefined : formatPrice(originalKurus, unit);
  const hasDiscount = discountPercent !== undefined && discountPercent > 0;
  const reading = [
    amount,
    original === undefined ? undefined : `${labels.oldPrice} ${original}`,
    hasDiscount ? labels.discountOff(discountPercent) : undefined,
  ]
    .filter(Boolean)
    .join(", ");
  return (
    <View
      accessible
      aria-label={label ?? reading}
      testID={testID}
      style={[
        {
          flexDirection: "row",
          flexWrap: "wrap",
          alignItems: "center",
          columnGap: theme.space[2],
          rowGap: theme.space[1],
        },
        style,
      ]}
    >
      <Text
        variant={ROLES[size]}
        weight="bold"
        style={{ fontVariant: ["tabular-nums"] }}
      >
        {amount}
      </Text>
      {original === undefined ? null : (
        <Text
          variant="small"
          color="text3"
          style={{
            fontVariant: ["tabular-nums"],
            textDecorationLine: "line-through",
          }}
        >
          {original}
        </Text>
      )}
      {hasDiscount ? (
        <Badge tone={discountTone} variant="soft">
          {formatDiscount(discountPercent)}
        </Badge>
      ) : null}
    </View>
  );
};
