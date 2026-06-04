"use client";

import type { AnchorHTMLAttributes } from "react";
import { springInteraction } from "@/styles/motion";
import { StoreLogoContainer, StoreLogoImage, StoreLogoMotion } from "./styles";

export type StoreLogoProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  name?: string;
};

export function StoreLogo({ name = "efood", ...props }: StoreLogoProps) {
  return (
    <StoreLogoMotion
      transition={springInteraction}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.99 }}
    >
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
    </StoreLogoMotion>
  );
}
