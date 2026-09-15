import { argbFromHex, hexFromArgb, themeFromSourceColor, type Scheme } from "@material/material-color-utilities";

const ROLE_KEYS: Array<[cssName: string, schemeKey: keyof Scheme]> = [
  ["primary", "primary"],
  ["on-primary", "onPrimary"],
  ["primary-container", "primaryContainer"],
  ["on-primary-container", "onPrimaryContainer"],
  ["secondary", "secondary"],
  ["on-secondary", "onSecondary"],
  ["secondary-container", "secondaryContainer"],
  ["on-secondary-container", "onSecondaryContainer"],
  ["tertiary", "tertiary"],
  ["on-tertiary", "onTertiary"],
  ["tertiary-container", "tertiaryContainer"],
  ["on-tertiary-container", "onTertiaryContainer"],
  ["error", "error"],
  ["on-error", "onError"],
  ["error-container", "errorContainer"],
  ["on-error-container", "onErrorContainer"],
  ["background", "background"],
  ["on-background", "onBackground"],
  ["surface", "surface"],
  ["on-surface", "onSurface"],
  ["surface-variant", "surfaceVariant"],
  ["on-surface-variant", "onSurfaceVariant"],
  ["outline", "outline"],
  ["outline-variant", "outlineVariant"],
];

function schemeToDeclarations(scheme: Scheme): string {
  return ROLE_KEYS.map(([cssName, schemeKey]) => {
    const value = scheme[schemeKey] as unknown as number;
    return `  --md-sys-color-${cssName}: ${hexFromArgb(value)};`;
  }).join("\n");
}

export function generateThemeCss(seedHex: string): string {
  const theme = themeFromSourceColor(argbFromHex(seedHex));
  const light = schemeToDeclarations(theme.schemes.light);
  const dark = schemeToDeclarations(theme.schemes.dark);

  return `:root {
${light}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${dark}
  }
}

:root[data-theme="dark"] {
${dark}
}

:root[data-theme="light"] {
${light}
}
`;
}
