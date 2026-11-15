import tokenSource from "./_tokens.json?raw";

export const tokenData = JSON.parse(tokenSource) as {
  direction: number;
  status: string;
  brands: Record<string, BrandTokens>;
};

export type BrandTokens = {
  reference: string;
  name: string;
  colors: Record<string, string>;
  darkColors: Record<string, string>;
  neutralScale: Record<string, string>;
  typography: Record<string, string>;
  pairings: { foreground: string; background: string; use: string; minimum: number }[];
  voice: Record<string, string>;
  guidance: string[];
};

export function contrastRatio(foreground: string, background: string) {
  const luminance = (hex: string) => {
    const channels = hex.slice(1).match(/.{2}/g)!.map((part) => parseInt(part, 16) / 255);
    const [r, g, b] = channels.map((channel) =>
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
    );
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return ((values[0] + 0.05) / (values[1] + 0.05)).toFixed(2);
}

export function paletteVariables(colors: Record<string, string>) {
  return Object.fromEntries(Object.entries(colors).map(([role, value]) => [`--bb-${role}`, value]));
}

export function jsonDownload(brand: BrandTokens) {
  const payload = JSON.stringify({ direction: 2, status: "proposed", brand }, null, 2);
  return `data:application/json;charset=utf-8,${encodeURIComponent(payload)}`;
}

export function cssDownload(brand: BrandTokens) {
  const declarations = [
    ...Object.entries(brand.colors).map(([key, value]) => `  --bb-${key}: ${value};`),
    ...Object.entries(brand.neutralScale).map(([key, value]) => `  --bb-neutral-${key}: ${value};`),
    `  --bb-font-display: "${brand.typography.display}";`,
    `  --bb-font-body: "${brand.typography.body}";`,
    `  --bb-font-mono: "${brand.typography.mono}";`,
  ];
  const darkDeclarations = Object.entries(brand.darkColors).map(([key, value]) => `  --bb-${key}: ${value};`);
  const css = `/* ${brand.reference} — proposed palette and type roles. Scoped to this board reference. */\n[data-brand-board="${brand.reference}"] {\n${declarations.join("\n")}\n}\n[data-brand-board="${brand.reference}"][data-theme="dark"] {\n${darkDeclarations.join("\n")}\n}\n`;
  return `data:text/css;charset=utf-8,${encodeURIComponent(css)}`;
}
