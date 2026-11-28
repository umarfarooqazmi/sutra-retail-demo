type Theme = {
  colors: Record<'background' | 'surface' | 'ink' | 'primary' | 'primaryContrast' | 'secondary' | 'accent' | 'line', string>;
  fonts: { heading: string; body: string };
  radius: string;
};

/** Converts theme tokens from site.config into CSS custom properties. */
export function themeToCss(theme: Theme): string {
  const c = theme.colors;
  return `:root{--c-bg:${c.background};--c-surface:${c.surface};--c-ink:${c.ink};--c-primary:${c.primary};--c-on-primary:${c.primaryContrast};--c-secondary:${c.secondary};--c-accent:${c.accent};--c-line:${c.line};--font-heading:${theme.fonts.heading};--font-body:${theme.fonts.body};--radius:${theme.radius};}`;
}
