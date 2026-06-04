"use client";

import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card, CardContentHeader, CardHeader } from "@/components/Card";
import { Stats } from "@/components/Stats";
import {
  HeroActions,
  HeroCardContent,
  HeroCardDescription,
  HeroCardWrapper,
  HeroContainer,
  HeroContent,
  HeroDescription,
  HeroSection,
  HeroStats,
  HeroText,
  HeroTitle,
} from "./styles";

export function Hero() {
  return (
    <HeroSection>
      <HeroContainer>
        <HeroContent>
          <HeroText>
            <Badge>Curadoria gastronômica premium</Badge>
            <HeroTitle>Peça experiências, não só comida.</HeroTitle>
            <HeroDescription>
              Uma vitrine moderna para descobrir restaurantes especiais, pratos
              autorais e entregas com acabamento impecável.
            </HeroDescription>
          </HeroText>

          <HeroActions>
            <Button>Explorar agora</Button>
            <Link href="#restaurants">
              <Button variant="neutral">Ver restaurantes</Button>
            </Link>
          </HeroActions>

          <HeroStats>
            <Stats value="4,9" label="Nota média" />
            <Stats value="30 min" label="Entrega média" />
            <Stats value="120+" label="Curadorias" />
          </HeroStats>
        </HeroContent>

        <HeroCardWrapper>
          <Card gap={20}>
            <CardHeader
              aspectRatio="square"
              imageAlt="Chef apresentando dois pratos autorais"
              imageSrc="/images/hero-card.webp"
              priority={true}
            />
            <HeroCardContent>
              <CardContentHeader>Menu degustação em casa</CardContentHeader>
              <HeroCardDescription>
                Restaurantes selecionados, embalagens premium e acompanhamento
                em tempo real.
              </HeroCardDescription>
              <Badge circleColor="#8FD38D" variant="neutral">
                Entrega chegando em 12 min
              </Badge>
            </HeroCardContent>
          </Card>
        </HeroCardWrapper>
      </HeroContainer>
    </HeroSection>
  );
}
