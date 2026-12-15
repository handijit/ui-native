import type { ReactElement } from "react";
import { useState } from "react";
import { Image, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useTheme } from "../../theme/ThemeProvider";
import type { TypeRole } from "../../types/theme";
import { Text } from "../Text";
import createStyles from "./styles";

export type AvatarSize = "sm" | "md" | "lg" | "xl";

export type AvatarProps = {
  /** The person or business; its initials stand in for a missing image, and it names the avatar. */
  name: string;
  imageUrl?: string;
  size?: AvatarSize;
  shape?: "circle" | "rounded";
  /** A primary ring (the signed-in person, an active story). */
  hasRing?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

const SIZES: Record<AvatarSize, { side: number; type: TypeRole }> = {
  sm: { side: 32, type: "caption" },
  md: { side: 40, type: "small" },
  lg: { side: 56, type: "title5" },
  xl: { side: 80, type: "title3" },
};

/** "Ahmet Yılmaz" → "AY", "ilhan" → "İ" (Turkish capitals). */
const initials = (name: string): string => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? (words[words.length - 1]?.[0] ?? "") : "";
  return `${first}${last}`.toLocaleUpperCase("tr-TR");
};

/** A person's picture, or their initials while there is none or it fails to load. */
export const Avatar = ({
  name,
  imageUrl,
  size = "md",
  shape = "circle",
  hasRing = false,
  testID,
  style,
}: AvatarProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const { side, type } = SIZES[size];
  const showImage = Boolean(imageUrl) && failedUrl !== imageUrl;
  return (
    <View
      accessible
      role="img"
      aria-label={name}
      testID={testID}
      style={[
        styles.avatar,
        {
          width: side,
          height: side,
          borderRadius: shape === "circle" ? side / 2 : theme.radius.sm,
        },
        hasRing && styles.ring,
        style,
      ]}
    >
      {showImage ? (
        <Image
          source={{ uri: imageUrl }}
          testID={testID ? `${testID}-image` : undefined}
          style={styles.image}
          onError={() => setFailedUrl(imageUrl ?? null)}
          accessibilityIgnoresInvertColors
        />
      ) : (
        <Text
          variant={type}
          weight="semibold"
          color="primaryText"
          maxFontSizeMultiplier={1.2}
        >
          {initials(name)}
        </Text>
      )}
    </View>
  );
};
