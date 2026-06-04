import * as m from "motion/react-m";
import styled from "styled-components";

export const FooterContainer = styled.footer`
  width: 100%;
  border-top: 1px solid #eadfd0;
  background: #fff9ef;
  padding: 56px 1rem 24px;
`;

export const FooterContent = styled(m.div)`
  display: grid;
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  gap: 48px;
`;

export const FooterMain = styled(m.div)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  @media (max-width: 760px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 520px) {
    flex-direction: column;
    align-items: center;
  }
`;

export const FooterBrand = styled(m.div)`
  display: grid;
  align-content: start;
  max-width: 360px;
  gap: 18px;

  @media (max-width: 760px) {
    grid-column: 1 / -1;
  }

  @media (max-width: 520px) {
    width: 100%;
    max-width: none;
  }
`;

export const FooterDescription = styled.p`
  margin: 0;
  color: #6d645e;
  font-size: 14px;
  line-height: 1.6;
`;

export const FooterNavigationWrapper = styled(m.div)`
  display: flex;
  gap: 140px;

  @media (max-width: 760px) {
    gap: 48px;
  }

  @media (max-width: 520px) {
    width: 100%;
    max-width: 420px;
    margin-top: 48px;
    justify-content: space-between;
  }
`;

export const FooterNavigation = styled.nav`
  display: grid;
  align-content: start;
  gap: 16px;
`;

export const FooterNavigationTitle = styled.h2`
  margin: 0;
  color: #211f1d;
  font-weight: 700;
  font-size: 14px;
`;

export const FooterLinks = styled.div`
  display: grid;
  gap: 12px;

  a {
    width: fit-content;
    color: #6d645e;
    font-size: 13px;
    text-decoration: none;
    transition: color 160ms ease;
  }

  a:hover {
    color: #ef5a46;
  }

  a:focus-visible {
    border-radius: 4px;
    outline: 2px solid #ef5a46;
    outline-offset: 3px;
  }
`;

export const FooterBottom = styled(m.div)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-top: 1px solid #eadfd0;
  padding-top: 24px;
`;

export const FooterCopyright = styled.p`
  margin: 0;
  color: #8a7f77;
  font-size: 12px;
`;

export const FooterLegal = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;

  a {
    color: #8a7f77;
    font-size: 12px;
    text-decoration: none;
  }

  a:hover {
    color: #211f1d;
  }
`;
