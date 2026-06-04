import * as m from "motion/react-m";
import styled from "styled-components";
import { Container } from "@/components/Container";

export const HeaderContainer = styled(m.header)`
  width: 100%;
  background: #fff9ef;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
`;

export const HeaderContent = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 20px 1rem;
`;
