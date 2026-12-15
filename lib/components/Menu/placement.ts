/** The trigger's frame in window coordinates, as `measureInWindow` reports it. */
export type AnchorRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type MenuPlacement = {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
};

const GAP = 4;
const EDGE = 8;

/**
 * Where the menu stands: under the trigger, or over it when it would run past the bottom of the
 * window; its end edge on the trigger's end edge (`end`) or its start on the trigger's start.
 */
export const placeMenu = (
  anchor: AnchorRect,
  window: { width: number; height: number },
  menuHeight: number,
  align: "start" | "end"
): MenuPlacement => {
  const below = anchor.y + anchor.height + GAP;
  const vertical =
    below + menuHeight > window.height - EDGE &&
    anchor.y - GAP - menuHeight >= EDGE
      ? { bottom: window.height - anchor.y + GAP }
      : { top: below };
  const horizontal =
    align === "end"
      ? { right: Math.max(EDGE, window.width - (anchor.x + anchor.width)) }
      : { left: Math.max(EDGE, anchor.x) };
  return { ...vertical, ...horizontal };
};
