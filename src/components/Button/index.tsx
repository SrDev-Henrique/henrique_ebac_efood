"use client";

import type { ComponentPropsWithoutRef } from "react";
import { springInteraction } from "@/styles/motion";
import { type ButtonVariant, StyledButton } from "./styles";

export type ButtonProps = Omit<
  ComponentPropsWithoutRef<typeof StyledButton>,
  "$fullWidth" | "$variant"
> & {
  fullWidth?: boolean;
  variant?: ButtonVariant;
};

export function Button({
  children,
  fullWidth = false,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <StyledButton
      $fullWidth={fullWidth}
      $variant={variant}
      transition={springInteraction}
      type={type}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98, y: 0 }}
      {...props}
    >
      {children}
    </StyledButton>
  );
}
