import styled from "styled-components";

export const PreviewContainer = styled.main`
  display: grid;
  width: 100%;
  margin: 0 auto;
  gap: 32px;
  padding: 64px 1rem;
  background: linear-gradient(180deg, #FFF9EF 0%, #F2E6D6 100%);
`;

export const PageHeader = styled.header`
  display: grid;
  gap: 8px;
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
`;

export const PageTitle = styled.h1`
  margin: 0;
  color: #211F1D;
  font-size: clamp(32px, 5vw, 48px);
  line-height: 1.1;
`;

export const PageDescription = styled.p`
  margin: 0;
  color: #6D645E;
  font-size: 16px;
  line-height: 1.6;
`;

export const ComponentSection = styled.section`
  display: grid;
  gap: 32px;
  border: 1px solid #f1d6ca;
  border-radius: 16px;
  background: #ffffff;
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 32px;
  box-shadow: 0 16px 40px rgb(61 41 41 / 8%);
`;

export const ComponentHeader = styled.header`
  display: grid;
  gap: 8px;
  border-bottom: 1px solid #f1d6ca;
  padding-bottom: 24px;
`;

export const ComponentTitle = styled.h2`
  margin: 0;
  color: #3d2929;
  font-size: 24px;
`;

export const ComponentDescription = styled.p`
  margin: 0;
  color: #735b5b;
  line-height: 1.6;
`;

export const ComponentExample = styled.div`
  display: grid;
  gap: 16px;
`;

export const ExampleLabel = styled.h3`
  margin: 0;
  color: #3d2929;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

export const ExampleGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
`;

export const ContainerExample = styled.div`
  width: 100%;
  border: 1px dashed #ef5a46;
  background: #fff9ef;
  padding: 16px;
  color: #6d645e;
  font-size: 13px;
  text-align: center;
`;

export const CardExampleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 24px;
`;
