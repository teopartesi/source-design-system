import type { ComponentPropsWithoutRef } from "react";
import { buttonClasses, type ButtonVariant } from "../Button/appearance.js";

export type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
  variant?: ButtonVariant;
};

export function ButtonLink({ variant, className, ...props }: ButtonLinkProps) {
  return <a className={buttonClasses(variant, className)} {...props} />;
}
