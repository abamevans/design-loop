const SPACING = new Set([
  "padding",
  "paddingtop",
  "paddingright",
  "paddingbottom",
  "paddingleft",
  "paddinginline",
  "paddingblock",
  "paddinginlinestart",
  "paddinginlineend",
  "margin",
  "margintop",
  "marginright",
  "marginbottom",
  "marginleft",
  "margininline",
  "marginblock",
  "gap",
  "rowgap",
  "columngap",
  "inset",
  "insetinline",
  "insetblock",
  "top",
  "right",
  "bottom",
  "left",
]);

const FONT_SIZE = new Set(["fontsize", "font"]);

export function normalizeProperty(property: string): string {
  return property.replace(/-/g, "").toLowerCase();
}

/** Radius is a shape. It is never a spacing property, even when the number matches the space scale. */
export function isRadiusProperty(property: string): boolean {
  return normalizeProperty(property).endsWith("radius");
}

export function isSpacingProperty(property: string): boolean {
  if (isRadiusProperty(property)) return false;
  return SPACING.has(normalizeProperty(property));
}

export function isFontSizeProperty(property: string): boolean {
  return FONT_SIZE.has(normalizeProperty(property));
}
