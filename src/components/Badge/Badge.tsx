import type { ComponentPropsWithoutRef } from "react";

export type BadgeProps = ComponentPropsWithoutRef<"span">;

export function Badge({ className = "", ...props }: BadgeProps) {
  return <span className={`ds-badge ${className}`.trim()} {...props} />;
}
