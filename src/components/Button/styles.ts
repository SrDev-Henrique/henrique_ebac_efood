import * as m from "motion/react-m";
import styled, { css } from "styled-components";

export type ButtonVariant = "primary" | "secondary" | "neutral";

type StyledButtonProps = {
  $fullWidth: boolean;
  $variant: ButtonVariant;
};

const variants = {
  primary: css`
    border-color: #EF5A46;
    background: #EF5A46;
    color: #fff8f2;

    &:hover:not(:disabled) {
      border-color: #dc4e3c;
      background: #dc4e3c;
    }
    `,
  secondary: css`
      border-color: #17493F;
      background: #17493F;
      color: #FFFFFF;
  
      &:hover:not(:disabled) {
        border-color: #133d34;
        background: #133d34;
      }
    `,
  neutral: css`
    border-color: #EADFD0;
    background: #FFFFFF;
    color: #211F1D;

    &:hover:not(:disabled) {
      border-color: #d9cec0;
      background: #f5f3f0;
    }
  `,
} satisfies Record<ButtonVariant, ReturnType<typeof css>>;

export const StyledButton = styled(m.button)<StyledButtonProps>`
  display: inline-flex;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "fit-content")};
  min-height: 40px;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: 999px;
  padding: 16px 26px;
  font-weight: 700;
  font-size: 14px;
  line-height: 20px;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    transform 160ms ease;

  ${({ $variant }) => variants[$variant]}

  &:active:not(:disabled) {
    transform: translateY(1px);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;
