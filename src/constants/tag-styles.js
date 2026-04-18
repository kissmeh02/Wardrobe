/**
 * Visual styles applied to item tags (pill badges).
 * Keys match tag strings stored in wardrobe data.
 */
export const TAG_STYLES = {
  work: { background: "#1a2a1a", color: "#7fbf7f" },
  cold: { background: "#1a2a2a", color: "#70c0c0" },
  formal: { background: "#1a1a2a", color: "#9090d0" },
  bespoke: { background: "#2a1f0e", color: "#d4aa4a" },
  size: { background: "#2a1a2a", color: "#d070d0" },
};

/** Fallback style for tags without a dedicated entry. */
export const TAG_DEFAULT_STYLE = {
  background: "#ede8e0",
  color: "#8a8278",
};
