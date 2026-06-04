"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StoreLogo } from "@/components/StoreLogo";
import { fadeUp, staggerContainer, viewportOnce } from "@/styles/motion";
import {
  FooterBottom,
  FooterBrand,
  FooterContainer,
  FooterContent,
  FooterCopyright,
  FooterDescription,
  FooterLegal,
  FooterLinks,
  FooterMain,
  FooterNavigation,
  FooterNavigationTitle,
  FooterNavigationWrapper,
} from "./styles";

export function Footer() {
  const isHome = usePathname() === "/";

  return (
    <FooterContainer>
      <FooterContent
        initial={isHome ? "hidden" : false}
        variants={staggerContainer}
        viewport={viewportOnce}
        whileInView={isHome ? "visible" : undefined}
      >
        <FooterMain variants={staggerContainer}>
          <FooterBrand variants={fadeUp}>
            <StoreLogo />
            <FooterDescription>
              Curadoria gastronômica para transformar cada pedido em uma
              experiência memorável.
            </FooterDescription>
          </FooterBrand>

          <FooterNavigationWrapper variants={fadeUp}>
            <FooterNavigation aria-label="Navegação da loja">
              <FooterNavigationTitle>Explore</FooterNavigationTitle>
              <FooterLinks>
                <Link href="/">Restaurantes</Link>
                <Link href="/">Experiências</Link>
                <Link href="/">Curadorias</Link>
              </FooterLinks>
            </FooterNavigation>

            <FooterNavigation aria-label="Informações institucionais">
              <FooterNavigationTitle>efood</FooterNavigationTitle>
              <FooterLinks>
                <Link href="/">Sobre nós</Link>
                <Link href="/">Seja parceiro</Link>
                <Link href="/">Atendimento</Link>
              </FooterLinks>
            </FooterNavigation>
          </FooterNavigationWrapper>
        </FooterMain>

        <FooterBottom variants={fadeUp}>
          <FooterCopyright>
            © 2026 efood. Experiências gastronômicas com curadoria.
          </FooterCopyright>
          <FooterLegal>
            <Link href="/">Termos de uso</Link>
            <Link href="/">Privacidade</Link>
          </FooterLegal>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
}
