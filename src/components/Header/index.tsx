"use client";

import Link from "next/link";
import type { HTMLAttributes, MouseEventHandler } from "react";
import { Button } from "@/components/Button";
import { StoreLogo } from "@/components/StoreLogo";
import { HeaderContainer, HeaderContent } from "./styles";

export type HeaderProps = HTMLAttributes<HTMLElement> & {
  onLoginClick?: MouseEventHandler<HTMLButtonElement>;
};

export function Header({ onLoginClick, ...props }: HeaderProps) {
  return (
    <HeaderContainer {...props}>
      <HeaderContent>
        <Link href="/">
          <StoreLogo />
        </Link>
        <Button variant="secondary" onClick={onLoginClick}>
          Entrar
        </Button>
      </HeaderContent>
    </HeaderContainer>
  );
}
