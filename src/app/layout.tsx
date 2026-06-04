import "@fontsource-variable/inter";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/lib/motion-provider";
import { StyledComponentsRegistry } from "@/lib/styled-components-registry";
import { GlobalStyle } from "@/styles/global";

export const metadata: Metadata = {
  title: "efood",
  description: "As melhores experiências gastronômicas em um só lugar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <StyledComponentsRegistry>
          <GlobalStyle />
          <MotionProvider>
            <Header />
            {children}
            <Footer />
          </MotionProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
