"use client";

import type { HTMLAttributes } from "react";
import { StyledContainer } from "./styles";

export type ContainerProps = HTMLAttributes<HTMLDivElement>;

export function Container({ children, ...props }: ContainerProps) {
  return <StyledContainer {...props}>{children}</StyledContainer>;
}
