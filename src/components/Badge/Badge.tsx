import type { ComponentPropsWithRef } from "react";

export type BadgeProps = ComponentPropsWithRef<"span">;

export function Badge({ className = "", ...props }: BadgeProps) {
  return <span className={`ds-badge ${className}`.trim()} {...props} />;
}
