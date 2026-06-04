"use client";

import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card, CardHeader } from "@/components/Card";
import {
  FeaturedContainer,
  FeaturedSection,
  FeaturedTitle,
  MetaSeparator,
  RestaurantContent,
  RestaurantDescription,
  RestaurantFooter,
  RestaurantHeading,
  RestaurantMeta,
  RestaurantName,
  RestaurantsGrid,
} from "./styles";

const restaurants = [
  {
    category: "Japonês contemporâneo",
    image: "/images/Casa-Nori.jpeg",
    name: "Casa Nori",
  },
  {
    category: "Grelhados e vinhos",
    image: "/images/Brasa-41.jpeg",
    name: "Brasa 41",
  },
  {
    category: "Italiano artesanal",
    image: "/images/Luna-Osteria.jpg",
    name: "Luna Osteria",
  },
];

export function FeaturedRestaurants() {
  return (
    <FeaturedSection id="restaurants">
      <FeaturedContainer>
        <FeaturedTitle>Restaurantes em destaque</FeaturedTitle>

        <RestaurantsGrid>
          {restaurants.map((restaurant) => (
            <Card gap={0} key={restaurant.name} padding={14}>
              <CardHeader
                imageAlt={`Pratos do restaurante ${restaurant.name}`}
                imageSrc={restaurant.image}
              />

              <RestaurantContent>
                <RestaurantHeading>
                  <RestaurantName>{restaurant.name}</RestaurantName>
                  <Badge variant="highlight">4,9</Badge>
                </RestaurantHeading>
                <RestaurantDescription>
                  {restaurant.category}
                </RestaurantDescription>
                <RestaurantMeta>
                  <span>Entrega premium</span>
                  <MetaSeparator aria-hidden="true">•</MetaSeparator>
                  <span>25–35 min</span>
                  <MetaSeparator aria-hidden="true">•</MetaSeparator>
                  <span>R$ 8,90</span>
                </RestaurantMeta>
              </RestaurantContent>

              <RestaurantFooter>
                <Button fullWidth>Saiba mais</Button>
              </RestaurantFooter>
            </Card>
          ))}
        </RestaurantsGrid>
      </FeaturedContainer>
    </FeaturedSection>
  );
}
