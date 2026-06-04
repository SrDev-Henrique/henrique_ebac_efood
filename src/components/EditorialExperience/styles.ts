import * as m from "motion/react-m";
import styled from "styled-components";
import { Container } from "@/components/Container";

export const EditorialSection = styled.section`
  width: 100%;
  padding: 60px 1rem;
  background: #17493f;
`;

export const EditorialContainer = styled(Container)`
  display: flex;
  flex-direction: row;
  grid-template-columns: minmax(0, 1fr) 240px;
  align-items: center;
  gap: clamp(56px, 10vw, 140px);
  max-width: 760px;

  @media (max-width: 800px) {
    flex-direction: column;
    text-align: center;
    align-items: center;
    justify-content: center;
  }
`;

export const EditorialContent = styled(m.div)`
  display: grid;
  max-width: 460px;
  gap: 20px;

  @media (max-width: 800px) {
    max-width: 540px
  }
`;

export const EditorialEyebrow = styled.p`
  margin: 0;
  color: #d8e8dd;
  font-weight: 600;
  font-size: 12px;
  line-height: 1.5;
`;

export const EditorialTitle = styled.h2`
  margin: 0;
  color: #ffffff;
  font-weight: 700;
  font-size: clamp(32px, 5vw, 44px);
  line-height: 1.08;
  letter-spacing: -0.03em;
`;

export const EditorialDescription = styled.p`
  margin: 0;
  color: #d8e8dd;
  font-size: 16px;
  line-height: 1.5;
`;

export const Phone = styled(m.div)`
  position: relative;
  display: grid;
  width: 160px;
  min-height: 266px;
  justify-self: end;
  gap: 20px;
  border: 6px solid rgb(216 232 221 / 24%);
  border-radius: 30px;
  background: #fff9ef;
  padding: 34px 16px 18px;
  box-shadow: 0 14px 30px rgb(0 0 0 / 12%);

  @media (max-width: 700px) {
    justify-self: start;
  }
`;

export const PhoneSpeaker = styled.span`
  position: absolute;
  top: 10px;
  left: 50%;
  width: 58px;
  height: 5px;
  border-radius: 999px;
  background: #211f1d;
  transform: translateX(-50%);
`;

export const PhoneGreeting = styled.strong`
  color: #211f1d;
  font-size: 14px;
  line-height: 1.3;
`;

export const PhoneCard = styled.div`
  display: grid;
  gap: 10px;
  border-radius: 18px;
  background: #ffffff;
  padding: 12px;
  box-shadow: 0 10px 20px rgb(33 31 29 / 8%);
`;

export const PhoneCardImage = styled.div`
  height: 38px;
  border-radius: 11px;
  background: #ef5a46;
`;

export const PhoneLine = styled.span<{ $width: string }>`
  width: ${({ $width }) => $width};
  height: 5px;
  border-radius: 999px;
  background: #e4d9cb;
`;

export const PhoneAction = styled.div`
  height: 34px;
  margin-top: auto;
  border-radius: 999px;
  background: #17493f;
`;
