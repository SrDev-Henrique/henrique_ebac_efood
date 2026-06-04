import * as m from "motion/react-m";
import styled from "styled-components";
import { CardContent } from "@/components/Card";
import { Container } from "@/components/Container";

export const HeroSection = styled.section`
  width: 100%;
  padding-top: calc(50px + 93px);
  padding-bottom: 50px;
  padding-inline: 1rem;
  background: linear-gradient(135deg, #fff9ef 0%, #f7ead9 100%);
`;

export const HeroContainer = styled(Container)`
  display: flex;
  flex-direction: row;
  align-items: start;
  justify-content: space-between;
  gap: clamp(48px, 8vw, 112px);

  @media (max-width: 900px) {
    flex-direction: column;
    text-align: center;
    align-items: center;
    justify-content: center;
  }
`;

export const HeroContent = styled(m.div)`
  display: flex;
  flex-direction: column;
  max-width: 560px;
  gap: 28px;

  @media (max-width: 900px) {
    align-items: center;
    justify-content: center;
  }
`;

export const HeroText = styled(m.div)`
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 900px) {
    align-items: center;
    justify-content: center;
  }
`;

export const HeroTitle = styled.h1`
  max-width: 520px;
  margin: 0;
  color: #211f1d;
  font-weight: 800;
  font-size: clamp(44px, 6vw, 64px);
  line-height: 0.98;
  letter-spacing: -0.04em;
`;

export const HeroDescription = styled.p`
  max-width: 520px;
  margin: 0;
  color: #6d645e;
  font-size: 16px;
  line-height: 1.55;
`;

export const HeroActions = styled(m.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

export const HeroStats = styled(m.div)`
  display: flex;
  flex-wrap: wrap;
  gap: clamp(28px, 5vw, 48px);
`;

export const HeroCardWrapper = styled(m.div)`
  width: 100%;
  max-width: 400px;
  justify-self: end;

  @media (max-width: 900px) {
    justify-self: start;
  }
`;

export const HeroCardContent = styled(CardContent)`
  justify-items: center;
  text-align: center;
`;

export const HeroCardDescription = styled.p`
  max-width: 300px;
  margin: 0;
  color: #6d645e;
  font-size: 14px;
  line-height: 1.5;
`;

export const HeroAnimatedItem = styled(m.div)`
  width: fit-content;

  @media (max-width: 900px) {
    margin-inline: auto;
  }
`;
