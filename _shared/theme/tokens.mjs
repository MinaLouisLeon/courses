// Design tokens shared by the slide (PPTX) and guide (PDF) generators.
// Change a value here and rebuild — every deck and guide in the track follows.

export const THEME_NAME = "React Track";

// Palette — "Ink & Tangerine": deep ink for dark slides, white for content,
// tangerine as the single sharp accent, teal = "modern / correct", red = "deprecated".
export const colors = {
  ink: "14162B",      // dark backgrounds, main text
  ink2: "232744",     // cards on dark slides
  paper: "FFFFFF",    // content slide background
  mist: "F2F3F8",     // cards on light slides
  line: "DCDFEA",     // hairlines, borders
  muted: "5D6279",    // secondary text on light
  mutedDark: "AEB3CC",// secondary text on dark
  accent: "FF6B3D",   // tangerine — the motif colour
  accentSoft: "FFE6DC",
  teal: "1FAE9E",     // modern / correct / labs
  tealSoft: "DDF5F1",
  danger: "E5484D",   // deprecated / wrong
  dangerSoft: "FDE4E4",
  warn: "F2A93B",
  code: "1B1E33",     // code panel background on slides
};

// Theme colour slots written into the .pptx theme, so the deck can be
// re-coloured from PowerPoint's Design > Variants > Colors as well.
export const schemeColors = {
  dk1: colors.ink, lt1: colors.paper, dk2: colors.muted, lt2: colors.mist,
  accent1: colors.accent, accent2: colors.teal, accent3: colors.danger,
  accent4: colors.warn, accent5: colors.ink2, accent6: colors.code,
  hlink: colors.accent, folHlink: colors.muted,
};

// Fonts. Slides use fonts that ship with Microsoft Office (Windows + Mac) so the
// decks look the same on any presenter's machine. The PDF embeds its own fonts.
export const slideFonts = { head: "Calibri", body: "Calibri", code: "Consolas" };
export const pdfFonts = { body: "Inter", code: "JetBrains Mono", arabic: "IBM Plex Sans Arabic" };

// Syntax highlighting themes (shiki).
export const codeThemes = { slides: "github-dark", pdf: "github-light" };

// Slide canvas: 16:9 widescreen, inches.
export const canvas = { w: 13.333, h: 7.5, margin: 0.6 };

// Motion.
export const motion = {
  morphMs: 1000,      // Morph transition duration
  fadeMs: 450,        // entrance fade per click
};
