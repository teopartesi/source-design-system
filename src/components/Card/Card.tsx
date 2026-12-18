import type { ComponentPropsWithRef } from "react";

export type CardProps = ComponentPropsWithRef<"article">;

export function Card({ className = "", ...props }: CardProps) {
  return <article className={`ds-card ${className}`.trim()} {...props} />;
}
