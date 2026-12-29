/**
 * Horizontal lockup, measured in krozfu-lockup-horizontal-color.svg (units of that file).
 * Positions start at the top left corner of the shield.
 */
export const lockup = {
  width: 1004,
  height: 360,
  shieldWidth: 291.94,
  /** The file of the wordmark has a margin of 10 around the letters */
  wordmark: { left: 345.94, top: 57.19, width: 632, height: 160 },
  /** Centered on the letters of the wordmark. The tracking gives the width of the official PNG, 685 */
  tagline: { center: 661.94, baseline: 292.81, fontSize: 35.58, letterSpacing: 7.6 },
} as const;

/** Top of a line box of `line-height: 1` in Space Grotesk, from its baseline: ascent 0.984em, descent 0.292em. */
export const taglineTop = lockup.tagline.baseline - 0.846 * lockup.tagline.fontSize;
