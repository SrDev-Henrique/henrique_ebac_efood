import styled from "styled-components";

export const StatsContainer = styled.div`
  display: grid;
  width: fit-content;
  gap: 4px;
`;

export const StatsValue = styled.strong`
  color: #211f1d;
  font-weight: 700;
  font-size: clamp(20px, 3vw, 24px);
  line-height: 1.2;
`;

export const StatsLabel = styled.span`
  color: #6d645e;
  font-size: clamp(11px, 2vw, 13px);
  line-height: 1.4;
`;
