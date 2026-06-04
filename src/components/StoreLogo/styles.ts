import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";

export const StoreLogoContainer = styled(Link)`
  display: block;
  width: 72px;
  height: 72px;
  border-radius: 10px;
  overflow: hidden;
`;

export const StoreLogoImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: contain;
  transform: scale(1.45);
`;
