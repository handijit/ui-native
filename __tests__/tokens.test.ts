import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { TOKENS } from "../lib/theme/tokens.generated";

// The design contract (NPM_PACKAGE §22): the copied tokens are exactly the installed
// @handijitcom/ui's. A ui update without `npm run tokens` fails here.
describe("design tokens", () => {
  const root = dirname(require.resolve("@handijitcom/ui/package.json"));
  const source = JSON.parse(
    readFileSync(join(root, "build/design/tokens.json"), "utf8")
  );
  const uiVersion = (
    JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as {
      version: string;
    }
  ).version;

  it("match the installed @handijitcom/ui", () => {
    expect(TOKENS.uiVersion).toBe(uiVersion);
    expect(TOKENS.themes).toEqual(source.themes);
    expect(TOKENS.typography).toEqual(source.typography);
    expect(TOKENS.spacing).toEqual(source.spacing);
    expect(TOKENS.radii).toEqual(source.radii);
    expect(TOKENS.motion).toEqual(source.motion);
    expect(TOKENS.fontWeights).toEqual(source.fontWeights);
  });

  it("give both schemes the same colour roles", () => {
    expect(Object.keys(TOKENS.themes.dark).sort()).toEqual(
      Object.keys(TOKENS.themes.light).sort()
    );
  });
});
