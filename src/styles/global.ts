"use client";

import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    background: #fff8f2;
  }

  body {
    margin: 0;
    background: #fff8f2;
    color: #3d2929;
    font-family: Arial, Helvetica, sans-serif;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
  }
`;
