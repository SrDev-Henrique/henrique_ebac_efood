"use client";

import type { ButtonHTMLAttributes } from "react";
import { type ButtonVariant, StyledButton } from "./styles";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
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
      type={type}
      {...props}
    >
      {children}
    </StyledButton>
  );
}
