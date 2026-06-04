"use client";

import { usePathname } from "next/navigation";
import type { ComponentPropsWithoutRef, MouseEventHandler } from "react";
import { Button } from "@/components/Button";
import { StoreLogo } from "@/components/StoreLogo";
import { slideFromTop } from "@/styles/motion";
import { HeaderContainer, HeaderContent } from "./styles";

export type HeaderProps = ComponentPropsWithoutRef<typeof HeaderContainer> & {
  onLoginClick?: MouseEventHandler<HTMLButtonElement>;
};

export function Header({ onLoginClick, ...props }: HeaderProps) {
  const isHome = usePathname() === "/";

  return (
    <HeaderContainer
      animate="visible"
      initial={isHome ? "hidden" : false}
      variants={slideFromTop}
      {...props}
    >
      <HeaderContent>
        <StoreLogo />
        <Button variant="secondary" onClick={onLoginClick}>
          Entrar
        </Button>
      </HeaderContent>
    </HeaderContainer>
  );
}
