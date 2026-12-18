import type { ComponentPropsWithoutRef } from "react";
import { buttonClasses, type ButtonVariant } from "./appearance.js";

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
};

export function Button({ variant, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}
