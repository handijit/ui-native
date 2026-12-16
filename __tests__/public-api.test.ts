import * as api from "../lib";

// The public API baseline (NPM_PACKAGE §22): a name that disappears is a breaking change.
const EXPECTED_EXPORTS = [
  "Button",
  "DEFAULT_LABELS",
  "Icon",
  "IconButton",
  "LabelsProvider",
  "Spinner",
  "Text",
  "ThemeProvider",
  "checkTheme",
  "contrast",
  "createTheme",
  "textStyle",
  "useLabels",
  "useTheme",
  // --- form controls (group A) ---
  "Field",
  "ReadOnlyValue",
  "Input",
  "PasswordInput",
  "Textarea",
  "MoneyInput",
  "SearchField",
  "Checkbox",
  "Switch",
  "Radio",
  "RadioGroup",
  "RadioCard",
  "Chip",
  "ChipGroup",
  "SegmentedControl",
  "QuantityStepper",
  "Rating",
  "RatingInput",
  "OtpInput",
  "BottomSheet",
  "Select",
  // --- end form controls ---
  // --- surfaces and feedback (group B) ---
  "Alert",
  "AppBar",
  "Avatar",
  "Badge",
  "BottomTabBar",
  "Card",
  "ChatBubble",
  "ConfirmDialog",
  "CountBadge",
  "DescriptionList",
  "Dialog",
  "Divider",
  "EmptyState",
  "ListGroup",
  "ListItem",
  "Menu",
  "MessageComposer",
  "OfflineBanner",
  "PageIndicator",
  "Progress",
  "SectionHeader",
  "Skeleton",
  "SkeletonText",
  "StatusBadge",
  "StatusDot",
  "StatusTabs",
  "Steps",
  "StickyActionBar",
  "Tabs",
  "TextLink",
  "Timeline",
  "ToastHub",
  "TotalsList",
  "useToast",
  // --- end surfaces and feedback ---
  // --- 0.2.0 ---
  "PressableArea",
  "Surface",
  "SURFACE_TEXT",
  "Price",
  "formatPrice",
  // --- end 0.2.0 ---
  // --- 0.3.0 ---
  "useMarks",
  // --- end 0.3.0 ---
  // --- 0.4.0 ---
  "Combobox",
  "formatDecimal",
  "matchesSearch",
  "normalizeSearchTerm",
  // --- end 0.4.0 ---
  // 0.5.0 adds props and icon names, no exports.
  // --- 0.7.0 ---
  "DateInput",
  "formatShortDate",
  "maskShortDate",
  "parseShortDate",
  // --- end 0.7.0 ---
];

it("exports exactly the public API", () => {
  expect(Object.keys(api).sort()).toEqual([...EXPECTED_EXPORTS].sort());
});
