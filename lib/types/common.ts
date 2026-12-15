/** The same names as @handijitcom/ui's `UIVariant`, so a screen reads alike on web and mobile. */
export type Variant =
  "primary" | "accent" | "secondary" | "outline" | "soft" | "ghost" | "danger";

/** Control size; every size keeps a touch target of at least 44 points. */
export type Size = "small" | "medium" | "large";

/** Status tones, the TASARIM §7 roles. */
export type Tone = "info" | "success" | "warning" | "danger" | "neutral";

/** The tones of a `Badge`: the status roles plus the brand's primary and accent. */
export type BadgeTone = Tone | "primary" | "accent";
