import type { ReactElement } from "react";
import Svg, { Path } from "react-native-svg";

import { ICON_PATHS } from "./paths.generated";

export type IconName = keyof typeof ICON_PATHS;

export type IconProps = {
  name: IconName;
  /** Points; the icons are drawn on a 16-point grid. */
  size?: number;
  color: string;
};

/** A built-in Bootstrap icon; decorative, so hidden from screen readers (the control names itself). */
export const Icon = ({ name, size = 20, color }: IconProps): ReactElement => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill={color}
    aria-hidden
    accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants"
  >
    {ICON_PATHS[name].map((path) => (
      <Path
        key={path.d}
        d={path.d}
        fillRule={path.evenOdd ? "evenodd" : "nonzero"}
      />
    ))}
  </Svg>
);
