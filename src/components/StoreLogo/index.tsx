"use client";

import Link from "next/link";
import type { HTMLAttributes } from "react";
import { StoreLogoCircle, StoreLogoContainer, StoreLogoName } from "./styles";

export type StoreLogoProps = HTMLAttributes<HTMLDivElement> & {
  name?: string;
};

export function StoreLogo({ name = "efood", ...props }: StoreLogoProps) {
  return (
    <Link href="/">
      <StoreLogoContainer {...props}>
        <StoreLogoCircle aria-hidden="true" />
        <StoreLogoName>{name}</StoreLogoName>
      </StoreLogoContainer>
    </Link>
  );
}
