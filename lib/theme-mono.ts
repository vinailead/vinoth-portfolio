// Shipped default theme ("Mono Contrast", picked from 4 rendered
// directions). Hand-authored rather than generated from lib/theme.ts's
// M3 seed pipeline: M3's TonalSpot algorithm forces a fixed chroma onto
// the primary/secondary/tertiary roles even from a zero-chroma gray seed
// (verified: seed #262626 -> primary #006874, a real teal, nearly
// identical hue to the "cool signal" direction it was meant to contrast
// with) — a true monochrome scheme can't come out of that pipeline.
// Contrast pairs checked >= 5.6:1 (WCAG AA is 4.5:1 for normal text) in
// both light and dark; e2e/theme.spec.ts verifies the real rendered page.
const LIGHT: Record<string, string> = {
  primary: "#17335C",
  "on-primary": "#FFFFFF",
  "primary-container": "#D8E2F7",
  "on-primary-container": "#0B1B33",
  secondary: "#46464A",
  "on-secondary": "#FFFFFF",
  "secondary-container": "#E1E1E6",
  "on-secondary-container": "#17171B",
  tertiary: "#3F3F42",
  "on-tertiary": "#FFFFFF",
  "tertiary-container": "#E3E2E6",
  "on-tertiary-container": "#1C1C1F",
  error: "#BA1A1A",
  "on-error": "#FFFFFF",
  "error-container": "#FFDAD6",
  "on-error-container": "#410002",
  background: "#FAFAF8",
  "on-background": "#1A1A18",
  surface: "#FAFAF8",
  "on-surface": "#1A1A18",
  "surface-variant": "#E7E6E2",
  "on-surface-variant": "#47463F",
  outline: "#79776E",
  "outline-variant": "#CAC8C0",
};

const DARK: Record<string, string> = {
  primary: "#B3C7F2",
  "on-primary": "#0B1B33",
  "primary-container": "#17335C",
  "on-primary-container": "#D8E2F7",
  secondary: "#C9C9CE",
  "on-secondary": "#2E2E32",
  "secondary-container": "#333337",
  "on-secondary-container": "#E1E1E6",
  tertiary: "#C6C5C9",
  "on-tertiary": "#2E2E31",
  "tertiary-container": "#333337",
  "on-tertiary-container": "#E3E2E6",
  error: "#FFB4AB",
  "on-error": "#690005",
  "error-container": "#93000A",
  "on-error-container": "#FFDAD6",
  background: "#121211",
  "on-background": "#E7E6E2",
  surface: "#121211",
  "on-surface": "#E7E6E2",
  "surface-variant": "#47463F",
  "on-surface-variant": "#CAC8C0",
  outline: "#948F86",
  "outline-variant": "#47463F",
};

function declarations(roles: Record<string, string>): string {
  return Object.entries(roles)
    .map(([name, hex]) => `  --md-sys-color-${name}: ${hex};`)
    .join("\n");
}

export function generateMonochromeThemeCss(): string {
  return `:root {
${declarations(LIGHT)}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${declarations(DARK)}
  }
}

:root[data-theme="dark"] {
${declarations(DARK)}
}

:root[data-theme="light"] {
${declarations(LIGHT)}
}
`;
}
