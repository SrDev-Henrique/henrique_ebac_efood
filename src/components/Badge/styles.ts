import styled, { css } from "styled-components";

export type BadgeVariant = "highlight" | "neutral" | "primary";

type StyledBadgeProps = {
  $variant: BadgeVariant;
};

type BadgeCircleProps = {
  $color: string;
};

const variants = {
  primary: css`
    background: #f7d8d2;
    color: #c94132;
  `,
  neutral: css`
    background: #17493f;
    color: #ffffff;
  `,
  highlight: css`
    background: #fff4d5;
    color: #8b6412;
  `,
} satisfies Record<BadgeVariant, ReturnType<typeof css>>;

export const StyledBadge = styled.span<StyledBadgeProps>`
  display: inline-flex;
  width: fit-content;
  min-height: 28px;
  align-items: center;
  gap: 8px;
  border-radius: 999px;
  padding: 5px 12px;
  font-weight: 700;
  font-size: 12px;
  line-height: 18px;

  ${({ $variant }) => variants[$variant]}
`;

export const BadgeCircle = styled.span<BadgeCircleProps>`
  width: 8px;
  height: 8px;
  flex: 0 0 8px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
`;
