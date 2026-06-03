import Image from "next/image";
import styled, { css } from "styled-components";

export type CardFallbackVariant = "green" | "red" | "yellow";
export type CardHeaderAspectRatio = "square" | "video";

type StyledCardProps = {
  $gap: string;
  $padding: string;
};

type CardFallbackProps = {
  $variant: CardFallbackVariant;
};

type StyledCardHeaderProps = {
  $aspectRatio: CardHeaderAspectRatio;
};

const fallbackVariants = {
  green: css`
    background: linear-gradient(135deg, #17493f 0%, #f9ebdd 100%);
  `,
  red: css`
    background: linear-gradient(135deg, #ef5a46 0%, #f9ebdd 100%);
  `,
  yellow: css`
    background: linear-gradient(135deg, #d9a441 0%, #f9ebdd 100%);
  `,
} satisfies Record<CardFallbackVariant, ReturnType<typeof css>>;

export const StyledCard = styled.article<StyledCardProps>`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: ${({ $gap }) => $gap};
  border-radius: 18px;
  background: #ffffff;
  padding: ${({ $padding }) => $padding};
  overflow: hidden;
`;

export const StyledCardHeader = styled.div<StyledCardHeaderProps>`
  position: relative;
  width: 100%;
  aspect-ratio: ${({ $aspectRatio }) =>
    $aspectRatio === "square" ? "5 / 4" : "16 / 9"};
  border-radius: 12px;
  overflow: hidden;
`;

export const CardImage = styled(Image)`
  object-fit: cover;
  object-position: center;
`;

export const CardFallback = styled.div<CardFallbackProps>`
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;

  ${({ $variant }) => fallbackVariants[$variant]}
`;

export const CardFallbackCircle = styled.span`
  width: 82px;
  height: 82px;
  border-radius: 50%;
  background: #ffffff;
`;

export const StyledCardContent = styled.div`
  display: grid;
  gap: 18px;
  padding: 18px 0;
`;

export const StyledCardContentHeader = styled.h3`
  margin: 0;
  color: #211f1d;
  font-weight: 700;
  font-size: 24px;
  line-height: 1.2;
`;

export const StyledCardContentDescription = styled.p`
  margin: 0;
  color: #6d645e;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.5;
`;

export const StyledCardFooter = styled.footer`
  width: 100%;
  margin-top: auto;
`;
