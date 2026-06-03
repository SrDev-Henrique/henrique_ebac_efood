import styled from "styled-components";
import { Container } from "@/components/Container";

export const HeaderContainer = styled.header`
  width: 100%;
  background: #fff9ef;
`;

export const HeaderContent = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 20px 24px;
`;
