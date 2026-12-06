/**
 * Length of the longest word in a display heading. The heading's CSS uses it as --fit to cap
 * the font size so that word still fits the screen whole (base.css, .display[style*='--fit']):
 * long Russian words like «пространства» must never break in the middle.
 */
export const longestWord = (lines: string[]) =>
  Math.max(1, ...lines.join(' ').split(/\s+/).map((w) => [...w].length));
