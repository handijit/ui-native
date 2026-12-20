import { checkTheme, contrast, createTheme, textStyle } from "../lib";
import type { Brand } from "../lib";

describe("createTheme", () => {
  it("turns the tokens into native values", () => {
    const theme = createTheme("light");
    expect(theme.scheme).toBe("light");
    expect(theme.color.bgPage).toBe("#ffffff");
    expect(theme.color.bgSurface).toBe("#ffffff");
    expect(theme.color.text2).toBe("#515b6e");
    expect(theme.space[4]).toBe(16);
    expect(theme.radius.box).toBe(12);
    expect(theme.control).toEqual({ sm: 36, md: 44, lg: 48 });
    expect(theme.motion).toEqual({ fast: 120, base: 200, slow: 320 });
    // 15 × 1.55 = 23.25 → 23; the web's 650 weight lands on the nearest native step.
    expect(theme.type.body).toEqual({
      family: "body",
      fontSize: 15,
      lineHeight: 23,
      weight: "regular",
      letterSpacing: 0,
    });
    expect(theme.type.h3.weight).toBe("bold");
    expect(theme.type.title4).toMatchObject({
      family: "body",
      weight: "semibold",
    });
    expect(theme.type.display.letterSpacing).toBe(-1.68);
    expect(createTheme("dark").color.bgPage).toBe("#080e1b");
  });

  it("lays a brand over the defaults, per scheme, without touching the rest", () => {
    const brand: Brand = {
      light: { primary: "#cd4d00" },
      dark: { primary: "#ff8a3d" },
      font: {
        body: { regular: "NunitoSans-Regular", bold: "NunitoSans-Bold" },
      },
      radius: { box: 14 },
      control: { lg: 50 },
      type: { title5: { fontSize: 16, weight: "extrabold" } },
    };
    const light = createTheme("light", brand);
    const dark = createTheme("dark", brand);
    expect(light.color.primary).toBe("#cd4d00");
    expect(dark.color.primary).toBe("#ff8a3d");
    expect(light.color.text).toBe(createTheme("light").color.text);
    expect(light.font.display).toEqual(light.font.body);
    expect(light.radius).toMatchObject({ box: 14, md: 14, pill: 999 });
    expect(light.control).toEqual({ sm: 36, md: 44, lg: 50 });
    expect(light.type.title5).toMatchObject({
      fontSize: 16,
      weight: "extrabold",
      family: "body",
    });
    expect(
      createTheme("light", { radius: { box: undefined } }).radius.box
    ).toBe(12);
  });
});

describe("textStyle", () => {
  it("uses the embedded face for the weight, else the system font's weight", () => {
    const branded = createTheme("light", {
      font: { body: { semibold: "Brand-SemiBold" } },
    });
    expect(textStyle(branded, "title5")).toEqual({
      fontSize: 15,
      lineHeight: 21,
      letterSpacing: 0,
      fontFamily: "Brand-SemiBold",
    });
    expect(textStyle(branded, "body")).toMatchObject({ fontWeight: "400" });
    expect(textStyle(branded, "body", "extrabold")).toMatchObject({
      fontWeight: "800",
    });
  });
});

describe("contrast and checkTheme", () => {
  it("measures WCAG ratios", () => {
    expect(contrast("#ffffff", "#000000")).toBe(21);
    expect(contrast("#FF6000", "#ffffff")).toBe(3.03);
    expect(contrast("#ffffff", "#cd4d00")).toBe(4.51);
    expect(() => contrast("orange", "#fff")).toThrow(TypeError);
  });

  it("passes for the Han Dijit themes and names a failing brand pair", () => {
    expect(checkTheme(createTheme("light"))).toEqual([]);
    expect(checkTheme(createTheme("dark"))).toEqual([]);
    const problems = checkTheme(
      createTheme("light", {
        light: { primary: "#ff6000", onPrimary: "#ffffff" },
      })
    );
    expect(problems).toEqual([
      {
        foreground: "onPrimary",
        background: "primary",
        ratio: 3.03,
        minimum: 4.5,
      },
    ]);
  });

  it("holds the border on a page the colour of the surface", () => {
    const light = createTheme("light");
    expect(contrast(light.color.border, light.color.bgPage)).toBe(1.29);
    expect(
      checkTheme(createTheme("light", { light: { border: "#eceff4" } }))
    ).toEqual([
      {
        foreground: "border",
        background: "bgPage",
        ratio: 1.15,
        minimum: 1.25,
      },
    ]);
    // A page a step under the surface separates by its fill; the border is not held there.
    expect(
      checkTheme(
        createTheme("light", {
          light: { bgPage: "#f1f3f7", border: "#e3e6ee" },
        })
      )
    ).toEqual([]);
  });

  it("gates white on the resting coral at 3.9:1 and the pressed coral at AA", () => {
    const light = createTheme("light");
    expect(light.color.accent).toBe("#e54728");
    expect(light.color.onAccent).toBe("#ffffff");
    expect(contrast(light.color.onAccent, light.color.accent)).toBe(3.99);
    expect(
      checkTheme(
        createTheme("light", {
          light: { accent: "#ec5534", accentActive: "#e24b2a" },
        })
      )
    ).toEqual([
      {
        foreground: "onAccent",
        background: "accent",
        ratio: 3.55,
        minimum: 3.9,
      },
      {
        foreground: "onAccent",
        background: "accentActive",
        ratio: 3.98,
        minimum: 4.5,
      },
    ]);
  });
});
