export type ButtonVariant = "primary" | "secondary";

export function buttonClasses(variant: ButtonVariant = "primary", extra = "") {
  return `ds-button ds-button--${variant} ${extra}`.trim();
}
