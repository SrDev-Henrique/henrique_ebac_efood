"use client";

import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card, CardHeader } from "@/components/Card";
import { fadeUp, staggerContainer, viewportOnce } from "@/styles/motion";
import {
  FeaturedContainer,
  FeaturedSection,
  FeaturedTitle,
  MetaSeparator,
  RestaurantCardMotion,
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
        <FeaturedTitle
          initial="hidden"
          variants={fadeUp}
          viewport={viewportOnce}
          whileInView="visible"
        >
          Restaurantes em destaque
        </FeaturedTitle>

        <RestaurantsGrid
          initial="hidden"
          variants={staggerContainer}
          viewport={viewportOnce}
          whileInView="visible"
        >
          {restaurants.map((restaurant) => (
            <RestaurantCardMotion key={restaurant.name} variants={fadeUp}>
              <Card gap={0} padding={14}>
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
            </RestaurantCardMotion>
          ))}
        </RestaurantsGrid>
      </FeaturedContainer>
    </FeaturedSection>
  );
}
