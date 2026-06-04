"use client";

import type { AnchorHTMLAttributes } from "react";
import { StoreLogoContainer, StoreLogoImage } from "./styles";

export type StoreLogoProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  name?: string;
};

export function StoreLogo({ name = "efood", ...props }: StoreLogoProps) {
  return (
    <StoreLogoContainer
      aria-label="Página inicial do efood"
      href="/"
      {...props}
    >
      <StoreLogoImage
        priority
        alt={`Logo ${name}`}
        height={72}
        src="/images/logo.webp"
        width={72}
      />
    </StoreLogoContainer>
  );
}
