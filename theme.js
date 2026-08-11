// theme.js
// Keeping colors, spacing, and font sizes in one place makes it easy to
// tweak the whole app's look without hunting through every file.
// TIP: Open the Figma file, click on a shape, and check the right-hand
// panel for its exact hex color / font — then swap the values below.

export const colors = {
  background: "#F5F3FA",     // soft lavender-white page background
  card: "#FFFFFF",
  primary: "#4B3FE4",        // deep indigo — main brand color
  primaryLight: "#EDEBFE",   // light indigo for selected chips / icons
  accent: "#FF7A59",         // warm coral — used for progress bars / highlights
  textDark: "#1E1B3A",
  textMuted: "#8B889C",
  border: "#ECE9F5",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  pill: 999,
};

export const font = {
  greeting: 14,
  name: 22,
  section: 18,
  body: 14,
  small: 12,
};
