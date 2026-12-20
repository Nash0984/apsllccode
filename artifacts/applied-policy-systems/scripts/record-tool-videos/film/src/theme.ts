/**
 * The film's look: the site's USWDS-based palette and type, as concrete colours because a render has no page CSS.
 * The values come from the custom properties in src/index.css and src/styles/tool-pages.css (--aps-ink, --aps-teal, --aps-teal-dark).
 */
import type { VideoTheme } from "@/lib/bd-video";
import { lightVideoTheme } from "@/lib/bd-video";

export const SERIF = '"Merriweather", Georgia, serif';
export const SANS = '"Public Sans", "Segoe UI", system-ui, sans-serif';

export const SITE = {
  bg: "#ffffff",
  text: "#1b1b1b",
  ink: "#112f4e",
  accent: "#00687d",
  link: "#0b4778",
  rule: "#dfe1e2",
  muted: "#565c65",
  /** USWDS blue 60v, for the pointer: it reads on the white page and on the navy header. */
  pointer: "#005ea2",
};

/** The band under the footage that carries the captions: the site's ink, darkened, with white text. */
export const CAPTION_BAND = "#0d2540";

export const filmTheme: VideoTheme = {
  ...lightVideoTheme,
  background: SITE.bg,
  foreground: SITE.ink,
  card: "#ffffff",
  cardForeground: SITE.text,
  primary: SITE.accent,
  primaryForeground: "#ffffff",
  mutedForeground: SITE.muted,
  border: SITE.rule,
  input: SITE.rule,
  ring: SITE.pointer,
  radius: 4,
  fontFamily: SANS,
};
