# Changelog

One section per version. Headings are `## [x.y.z] - date`: the publish workflow reads the section
of the version being released and uses it as the GitHub Release note.

## [Unreleased]

## [0.9.0] - 2026-12-20

The white light page of `@handijitcom/ui` 4.14.0 (TASARIM §7).

### Changed

- **The light page is white.** `bgPage` in the light theme `#f4f6fb` → `#ffffff`, the same as
  `bgSurface` (tokens of `@handijitcom/ui` 4.14.0). What an app sees: every screen on `bgPage` turns
  white in light; `Card`, `ListGroup`, `ChatBubble`, `Dialog`, `Menu`, `AppBar`, `BottomTabBar`,
  `StickyActionBar` and `MessageComposer` keep their borders and hairlines, which now carry the
  separation alone. The dark theme is unchanged.
- **A `Surface` on the page draws its border.** `hasBorder` unset now turns the border on when the
  tone's fill equals `bgPage` (`surface` in light; never `page`), so a white surface stays apart from
  the white page; `hasBorder={false}` leaves it off. A brand with a page a step under its surface
  draws as before.
- **`checkTheme` holds the border on a white page.** When `bgPage` equals `bgSurface`, `border` on
  `bgPage` is checked at 1.25:1 (the Han Dijit light border is 1.29:1).

## [0.8.0] - 2026-12-20

The conversion coral of `@handijitcom/ui` 4.13.0 (TASARIM §7).

### Changed

- **The coral is one step darker and carries white.** `accent` `#fb6041` → `#e54728`,
  `accentHover` `#f99884` → `#d73817`, `accentActive` `#f05133` → `#cf300c`, `onAccent` ink
  `#091122` → white `#ffffff`, in both schemes (tokens of `@handijitcom/ui` 4.13.0). What an app
  sees: `Button` and `IconButton` `accent`, a solid `accent` `Badge`, an `accent` `CountBadge` and
  `Progress tone="accent"` draw on the deeper coral, with white text and icons. `accentText` and
  `accentSoft` are unchanged.
- **`checkTheme` carries the recorded exception.** `onAccent` on `accent` is checked at 3.9:1 (white
  on the resting coral is 3.99:1); `onAccent` on `accentActive` is a new pair at 4.5:1, so the
  pressed coral keeps AA.

## [0.7.0] - 2026-12-16

What the Hayrat Dolap app found missing (M8: Teşekkür Kartı, the application form).

### Added

- `Surface` tone `premium`: a dark card with a metallic frame (a thank-you card). Four native colour
  roles draw it, `premiumSurface`, `onPremiumSurface`, `premiumText` and `premiumLine` (type
  `NativeColorRole`, part of `ColorRole`); they start from design roles (light `text` with
  `bgSurface` words, dark `bgInset` with `text` words, `favorite` for the accent and the frame), so a
  brand sets its own gold. `SURFACE_TEXT.premium` is `onPremiumSurface`. `checkTheme` checks
  `onPremiumSurface` and `premiumText` at 4.5:1 and `premiumLine` at 3:1 on `premiumSurface`.
- `DateInput` (`DateInputProps`): a calendar day typed as GG.AA.YYYY on an ISO `value`; the dots go
  in as the digits are typed, a number pad opens, text that is incomplete or not a real day
  ("31.02.2026") is drawn invalid when the field loses focus, and the format is read after the
  label. No calendar and no native dependency.
- `maskShortDate`, `parseShortDate`, `formatShortDate`: the GG.AA.YYYY helpers `DateInput` uses.
- `AppBar` `onClose` and `closePlacement` (`start`, the default, or `end`): an X button named
  `labels.close` ("Kapat") for a modal-like screen; with `onBack` as well it sits at the end.
- Labels `datePlaceholder`, `dateHint`.

## [0.6.0] - 2026-12-15

What the Hayrat Dolap app found missing.

### Added

- Colour roles `link` and `linkHover`, the web's `link` / `link-hover` (tokens of
  `@handijitcom/ui` 4.6.0). Both equal `primaryText` in each scheme, so nothing looks different until
  a brand sets them. `TextLink` (`tone="brand"`) and a `Checkbox` `labelLink` draw with `link`, and
  with `linkHover` while pressed. `checkTheme` checks both as text on `bgPage`, `bgSurface` and
  `bgRaised`.
- `Badge` `color`: a fill that comes as data (a club package's `#rrggbb`, `#rgb` also taken). The
  word takes whichever of `text`, `bgSurface`, `onPrimary` reads best on it, at least 4.5:1; an
  invalid colour, or one no role reads on, draws the badge from `tone` and `variant` (neutral by
  default).
- `Badge` `shape`: `rounded` (default) or `pill`, the capsule of a member label.

## [0.5.0] - 2026-12-15

### Added

- `Checkbox` `isLabelHidden` (the name `Field` uses): no text beside the box, the label stays its
  accessible name; a box-only checkbox keeps a 44-point square target. For a selection whose row
  already names it (a cart line).
- Built-in icons for empty states: `cart`, `box`, `heart`, `bell`, `chat`, `geoAlt`, `creditCard`,
  `receipt` (Bootstrap Icons).

### Changed

- The `build/index.mjs` gzip budget is 48 kB (was 40 kB). Metro does not tree-shake, so splitting
  parts into subpath entries while the root still exports them would not shrink what an app loads;
  the reasoning is in `scripts/report-size.mjs`.

## [0.4.0] - 2026-12-15

### Added

- `Combobox` (`ComboboxOption`, `ComboboxProps`): a `Select` with a search box for long lists (81
  provinces, a district list). Single choice; `searchPlaceholder`, `emptyMessage`, option
  `description`. The search ignores Turkish case and marks; the result count and the chosen option
  are announced as the list changes.
- `normalizeSearchTerm` and `matchesSearch`: Turkish search folding without `Intl`, the same keys
  as the web library's helpers.
- `formatDecimal`: "1.234,5" (TASARIM §9).
- `Progress` tones `primary` (the same fill as `brand`) and `accent`.
- `Price` `discountPercent` takes a fraction: "%23,4" on the badge and "%23,4 indirim" read aloud.
  Whole percents are unchanged.
- `BottomTabBar` `renderLabel` receives a second argument (`BottomTabBarLabelProps`): the built-in
  label's `maxFontSizeMultiplier` and resolved `style`. The one-argument form still works.
- `BottomSheet` `toolbar`: fixed under the header while the body scrolls. `children` is optional.
- Labels `noResults`, `resultCount`.

### Fixed

- `BottomSheet` draws the line above the footer only when it has a body.

## [0.3.0] - 2026-12-15

### Added

- `tabLabel` typography role (the `caption` style until a brand sets it) and `BottomTabBar`
  `labelVariant`: a brand gives the tab bar a 10-point label with
  `type: { tabLabel: { fontSize: 10, lineHeight: 12 } }`; large text still grows it up to the size a
  `caption` label grows to.
- `BottomTabBar` items: `longPressActionLabel` (the action's name) and `longPressHint` (read after
  the tab's name). `longPressLabel` is deprecated and still fills either one left unset.
- `IconButton` `selectedStyle`: `fill` (default, the soft background) or `icon` (only the icon
  changes).
- `BottomSheet` `description` and `headerAlign: "start" | "center"`.
- `Checkbox` `labelLink` (`CheckboxLabelLink`): words of the label drawn as a link, opened by a tap
  on them or by a separate screen-reader action, while the whole sentence stays the name.
- Typed brand marks: `Brand<M>` and `Theme<M>`, inferred by `createTheme` from a brand declared with
  `satisfies Brand`, and `useMarks(BRAND.marks)`.
- Labels `longPressAction`, `openLink`.

### Changed

- A tab's long-press action without a label is named "Diğer seçenekler" (`labels.longPressAction`);
  it was the hint sentence.

## [0.2.0] - 2026-12-15

### Added

- `BottomTabBar` items: `weight` (flex share, for a long label), `labelLines` (1 or 2 before "…"),
  `badgeTone`, `badgeVariant: "dot"`, `badgeLabel`, `onLongPress` with `longPressLabel` (announced
  as the hint and a `longpress` accessibility action); the bar's `hasBadgeRing`.
- `CountBadge`: the `accent` tone, `variant: "dot"` (no number; `aria-label` is what it says),
  `hasRing` (a ring in the surface colour for a badge on an icon).
- `Badge`: `primary` and `accent` tones in every variant (`BadgeTone`).
- `Surface`: a plain tinted area (`tone`, `radius`, `padding`, `hasBorder`) and `SURFACE_TEXT`,
  the text role that reads on each tone.
- `Price` from an integer in kuruş, with a struck earlier price read as "eski fiyat" and a discount
  badge; `formatPrice` ("1.234,56 TL", no `Intl`).
- `AppBar`: `titleVariant` and `titleWeight`.
- `IconButton`: `isSelected` for toggles (announced as selected; `renderIcon` receives it).
- `PressableArea`: any content as one named, pressable element with a 44-point target.
- `Brand.marks`, resolved per scheme into `theme.marks`, for brand colours that are not roles.
- Labels `newDot`, `longPressHint`, `oldPrice`, `discountOff`.

### Changed

- `checkTheme` also checks `text` on `bgRaised` and `bgInset`, and `onBrandSurface` on
  `brandSurface` and `brandSurfaceDeep` (the pairs `Surface` draws).
- `BottomTabBar` labels are centred and each tab has a 4-point side padding, so neighbouring labels
  never touch.

## [0.1.0] - 2026-12-15

### Added

- First release: `ThemeProvider` and `useTheme` on the `@handijitcom/ui/design` tokens (light and
  dark), `Brand` overrides, `createTheme`, `checkTheme`, `contrast`, `textStyle`;
  `LabelsProvider`; `Text`, `Button`, `IconButton`, `TextLink`, `Spinner`, `Icon`.
- Form controls: `Field`, `ReadOnlyValue`, `Input`, `PasswordInput`, `Textarea`, `MoneyInput`,
  `SearchField`, `Checkbox`, `Switch`, `RadioGroup`, `Radio`, `RadioCard`, `Chip`, `ChipGroup`,
  `SegmentedControl`, `QuantityStepper`, `Rating`, `RatingInput`, `OtpInput`, `BottomSheet`, `Select`.
- Surfaces, navigation, feedback and overlays: `Card`, `ListGroup`, `ListItem`, `DescriptionList`,
  `TotalsList`, `SectionHeader`, `Divider`, `AppBar`, `Tabs`, `StatusTabs`, `BottomTabBar`,
  `StickyActionBar`, `PageIndicator`, `Steps`, `Timeline`, `Badge`, `StatusBadge`, `CountBadge`,
  `StatusDot`, `Alert`, `ToastHub`, `useToast`, `EmptyState`, `OfflineBanner`, `Skeleton`,
  `SkeletonText`, `Progress`, `Avatar`, `Dialog`, `ConfirmDialog`, `Menu`, `ChatBubble`,
  `MessageComposer`.

[0.9.0]: https://github.com/handijit/ui-native/releases/tag/v0.9.0
[0.8.0]: https://github.com/handijit/ui-native/releases/tag/v0.8.0
[0.7.0]: https://github.com/handijit/ui-native/releases/tag/v0.7.0
[0.6.0]: https://github.com/handijit/ui-native/releases/tag/v0.6.0
[0.5.0]: https://github.com/handijit/ui-native/releases/tag/v0.5.0
[0.4.0]: https://github.com/handijit/ui-native/releases/tag/v0.4.0
[0.3.0]: https://github.com/handijit/ui-native/releases/tag/v0.3.0
[0.2.0]: https://github.com/handijit/ui-native/releases/tag/v0.2.0
[0.1.0]: https://github.com/handijit/ui-native/releases/tag/v0.1.0
