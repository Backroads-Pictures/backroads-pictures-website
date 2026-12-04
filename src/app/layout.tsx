import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource-variable/inter/opsz.css";
import "@fontsource-variable/inter/opsz-italic.css";
import "./globals.css";
import IntroProvider from "@/providers/IntroProvider";
import IntroAnimation from "@/components/intro/IntroAnimation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContentWrapper from "@/components/layout/ContentWrapper";
import FooterWrapper from "@/components/layout/FooterWrapper";
import CustomCursor from "@/components/ui/CustomCursor";
import PageTransitionProvider from "@/components/layout/PageTransition";

const garamond = localFont({
  src: [
    {
      path: "../../public/fonts/ITCGaramondStd-Bk.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/ITCGaramondStd-BdCond.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/ITCGaramondStd-LtCond.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/ITCGaramondStd-LtCondIta.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/ITCGaramondStd-BkCondIta.otf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-garamond",
  display: "swap",
});

const anzeigen = localFont({
  src: "../../public/fonts/AnzeigenGroteskPro.otf",
  variable: "--font-anzeigen",
  display: "swap",
});

const basisMono = localFont({
  src: "../../public/fonts/BasisGrotesqueProMono-Regular.otf",
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Backroads Pictures | Production Company & Creative Studio",
  description:
    "Backroads Pictures is a full-service production company and creative studio crafting compelling visual narratives for brands, agencies, and networks.",
  openGraph: {
    title: "Backroads Pictures",
    description:
      "A full-service production company and creative studio crafting compelling visual narratives.",
    siteName: "Backroads Pictures",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${garamond.variable} ${anzeigen.variable} ${basisMono.variable} antialiased`}
      >
        <IntroProvider>
          <PageTransitionProvider>
            <CustomCursor />
            <IntroAnimation />
            <Header />
            <ContentWrapper>{children}</ContentWrapper>
            <FooterWrapper>
              <Footer />
            </FooterWrapper>
          </PageTransitionProvider>
        </IntroProvider>
      </body>
    </html>
  );
}
