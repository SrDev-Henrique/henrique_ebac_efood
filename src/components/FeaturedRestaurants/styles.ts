import * as m from "motion/react-m";
import styled from "styled-components";
import {
  CardContent,
  CardContentDescription,
  CardContentHeader,
  CardFooter,
} from "@/components/Card";
import { Container } from "@/components/Container";

export const FeaturedSection = styled.section`
  width: 100%;
  padding: 60px 1rem;
  background: #fff9ef;
`;

export const FeaturedContainer = styled(Container)`
  display: grid;
  gap: 28px;
`;

export const FeaturedTitle = styled(m.h2)`
  margin: 0;
  color: #211f1d;
  font-weight: 700;
  font-size: clamp(28px, 4vw, 36px);
  line-height: 1.15;
`;

export const RestaurantsGrid = styled(m.div)`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

export const RestaurantContent = styled(CardContent)`
  gap: 4px;
  padding: 18px 0;
`;

export const RestaurantHeading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

export const RestaurantName = styled(CardContentHeader)`
  font-size: 20px;
`;

export const RestaurantDescription = styled(CardContentDescription)`
  font-size: 12px;
`;

export const RestaurantMeta = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 12px 0 0;
  color: #6d645e;
  font-size: 12px;
  line-height: 1.5;
`;

export const MetaSeparator = styled.span`
  color: #9b9088;
`;

export const RestaurantFooter = styled(CardFooter)`
  padding-top: 2px;
`;

export const RestaurantCardMotion = styled(m.div)`
  display: flex;
`;
