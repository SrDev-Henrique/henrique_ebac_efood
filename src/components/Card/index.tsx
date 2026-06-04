"use client";

import type { HTMLAttributes } from "react";
import {
  CardFallback,
  CardFallbackCircle,
  type CardFallbackVariant,
  type CardHeaderAspectRatio,
  CardImage,
  StyledCard,
  StyledCardContent,
  StyledCardContentDescription,
  StyledCardContentHeader,
  StyledCardFooter,
  StyledCardHeader,
} from "./styles";

type SpacingValue = number | string;

function getSpacingValue(value: SpacingValue) {
  return typeof value === "number" ? `${value}px` : value;
}

export type CardProps = HTMLAttributes<HTMLElement> & {
  gap?: SpacingValue;
  padding?: SpacingValue;
};

export function Card({
  children,
  gap = 18,
  padding = 18,
  ...props
}: CardProps) {
  return (
    <StyledCard
      $gap={getSpacingValue(gap)}
      $padding={getSpacingValue(padding)}
      {...props}
    >
      {children}
    </StyledCard>
  );
}

export type CardHeaderProps = HTMLAttributes<HTMLDivElement> & {
  aspectRatio?: CardHeaderAspectRatio;
  fallbackVariant?: CardFallbackVariant;
  imageAlt?: string;
  imageSrc?: string;
  priority?: boolean;
};

export function CardHeader({
  aspectRatio = "video",
  children,
  fallbackVariant = "green",
  imageAlt = "",
  imageSrc,
  priority = false,
  ...props
}: CardHeaderProps) {
  return (
    <StyledCardHeader $aspectRatio={aspectRatio} {...props}>
      {imageSrc ? (
        <CardImage
          fill
          alt={imageAlt}
          sizes="(max-width: 768px) 100vw, 400px"
          src={imageSrc}
          priority={priority}
        />
      ) : (
        <CardFallback $variant={fallbackVariant}>
          <CardFallbackCircle aria-hidden="true" />
        </CardFallback>
      )}
      {children}
    </StyledCardHeader>
  );
}

export type CardContentProps = HTMLAttributes<HTMLDivElement>;

export function CardContent({ children, ...props }: CardContentProps) {
  return <StyledCardContent {...props}>{children}</StyledCardContent>;
}

export type CardContentHeaderProps = HTMLAttributes<HTMLHeadingElement>;

export function CardContentHeader({
  children,
  ...props
}: CardContentHeaderProps) {
  return (
    <StyledCardContentHeader {...props}>{children}</StyledCardContentHeader>
  );
}

export type CardContentDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export function CardContentDescription({
  children,
  ...props
}: CardContentDescriptionProps) {
  return (
    <StyledCardContentDescription {...props}>
      {children}
    </StyledCardContentDescription>
  );
}

export type CardFooterProps = HTMLAttributes<HTMLElement>;

export function CardFooter({ children, ...props }: CardFooterProps) {
  return <StyledCardFooter {...props}>{children}</StyledCardFooter>;
}
