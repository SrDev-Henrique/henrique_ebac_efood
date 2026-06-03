"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { StatsContainer, StatsLabel, StatsValue } from "./styles";

export type StatsProps = HTMLAttributes<HTMLDivElement> & {
  label: ReactNode;
  value: ReactNode;
};

export function Stats({ label, value, ...props }: StatsProps) {
  return (
    <StatsContainer {...props}>
      <StatsValue>{value}</StatsValue>
      <StatsLabel>{label}</StatsLabel>
    </StatsContainer>
  );
}
