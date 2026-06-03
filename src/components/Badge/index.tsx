"use client";

import type { HTMLAttributes } from "react";
import { BadgeCircle, type BadgeVariant, StyledBadge } from "./styles";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  circleColor?: string;
  variant?: BadgeVariant;
};

export function Badge({
  children,
  circleColor,
  variant = "primary",
  ...props
}: BadgeProps) {
  return (
    <StyledBadge $variant={variant} {...props}>
      {circleColor && <BadgeCircle $color={circleColor} aria-hidden="true" />}
      {children}
    </StyledBadge>
  );
}
