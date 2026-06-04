"use client";

import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    font-family: "Inter Variable", "Inter", sans-serif;
  }

  html {
    background: #fff8f2;
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    background: #fff8f2;
    color: #3d2929;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
  }
`;
