import { describe, it, expect } from "vitest";
import { argbFromHex, hexFromArgb, themeFromSourceColor } from "@material/material-color-utilities";
import { generateThemeCss } from "./theme";

describe("generateThemeCss", () => {
  const seed = "#2B2620";
  const css = generateThemeCss(seed);
  const expectedTheme = themeFromSourceColor(argbFromHex(seed));
  const expectedLightPrimary = hexFromArgb(expectedTheme.schemes.light.primary);
  const expectedDarkPrimary = hexFromArgb(expectedTheme.schemes.dark.primary);

  it("defines the light primary color at :root", () => {
    const rootBlock = css.split("@media")[0];
    expect(rootBlock).toContain(`--md-sys-color-primary: ${expectedLightPrimary};`);
  });

  it("defines a different primary color for dark mode", () => {
    expect(expectedDarkPrimary).not.toBe(expectedLightPrimary);
    expect(css).toContain(`--md-sys-color-primary: ${expectedDarkPrimary};`);
  });

  it("defines both a system-preference dark block and an explicit [data-theme] override", () => {
    expect(css).toContain('@media (prefers-color-scheme: dark)');
    expect(css).toContain(':root[data-theme="dark"]');
    expect(css).toContain(':root[data-theme="light"]');
  });

  it("defines the full set of M3 color roles used by the site", () => {
    const requiredRoles = [
      "primary", "on-primary", "primary-container", "on-primary-container",
      "secondary", "on-secondary", "secondary-container", "on-secondary-container",
      "surface", "on-surface", "surface-variant", "on-surface-variant",
      "outline", "background", "on-background", "error", "on-error",
    ];
    for (const role of requiredRoles) {
      expect(css).toContain(`--md-sys-color-${role}:`);
    }
  });
});
