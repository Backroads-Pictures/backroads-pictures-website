import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import JsonLd from "@/components/seo/JsonLd";
import { ASSET_URL, SHARE_IMAGE, SITE_NAME, SITE_URL, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";
import IntroProvider from "@/providers/IntroProvider";
import IntroAnimation from "@/components/intro/IntroAnimation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContentWrapper from "@/components/layout/ContentWrapper";
import FooterWrapper from "@/components/layout/FooterWrapper";
import CustomCursor from "@/components/ui/CustomCursor";
import PageTransitionProvider from "@/components/layout/PageTransition";
import BrowserChrome from "@/components/layout/BrowserChrome";
import DispatchSignup from "@/components/layout/DispatchSignup";
import MotionProvider from "@/providers/MotionProvider";
import SiteOnly from "@/components/layout/SiteOnly";
import SiteAnalytics from "@/components/analytics/SiteAnalytics";
import { themeScript } from "@/lib/theme";

/* Inter for body text (a sans reading face; the brand's sans, Anzeigen Grotesk,
   is a headline cut). ITC Garamond for serif accents, Anzeigen Grotesk for
   display headlines, Basis Grotesque Mono for small capitals labels. */
const inter = localFont({
  src: [
    { path: "../../public/fonts/Inter-latin-wght.woff2", weight: "100 900", style: "normal" },
    { path: "../../public/fonts/Inter-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const garamond = localFont({
  src: [
    { path: "../../public/fonts/ITCGaramondStd-Bk.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/ITCGaramondStd-BdCond.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/ITCGaramondStd-LtCond.woff2", weight: "300", style: "normal" },
    { path: "../../public/fonts/ITCGaramondStd-LtCondIta.woff2", weight: "300", style: "italic" },
    { path: "../../public/fonts/ITCGaramondStd-BkCondIta.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-garamond",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  // Used further down the page (case studies, decks, a few accents), so it loads when needed
  preload: false,
});

const anzeigen = localFont({
  src: "../../public/fonts/AnzeigenGroteskPro.woff2",
  variable: "--font-anzeigen",
  display: "swap",
});

const basisMono = localFont({
  src: "../../public/fonts/BasisGrotesqueProMono-Regular.woff2",
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

/* Phones: full-bleed edge to edge (safe areas handled in CSS) */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Pages set their own title; this template adds the brand unless a page opts out
  title: {
    default: "Backroads Pictures | Award-Winning Documentary & Branded Film Studio",
    template: "%s | Backroads Pictures",
  },
  description:
    "An Emmy-nominated and Webby Award-winning creative studio bringing the craft of independent cinema to global brands, entertainment platforms and mission-driven organizations.",
  applicationName: SITE_NAME,
  // Home-screen label on iPhone
  appleWebApp: { title: "Backroads" },
  // Stop phones turning numbers and places in our copy into call/map links
  formatDetection: { telephone: false, address: false, email: false },
  // Canonical URL and og:url are set per page (pageMetadata), so no page inherits "/"
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    title: "Backroads Pictures | Award-Winning Documentary & Branded Film Studio",
    description:
      "An Emmy-nominated and Webby Award-winning creative studio bringing the craft of independent cinema to global brands, entertainment platforms and mission-driven organizations.",
    images: [{ ...SHARE_IMAGE, url: `${ASSET_URL}${SHARE_IMAGE.url}` }],
  },
  twitter: { card: "summary_large_image", images: [`${ASSET_URL}${SHARE_IMAGE.url}`] },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1 },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Phone browser-bar tint; the script below and BrowserChrome keep it matching the page */}
        <meta name="theme-color" content="#ede5d5" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Films play from Vimeo: open those connections before the first hover or click */}
        <link rel="preconnect" href="https://player.vimeo.com" />
        <link rel="preconnect" href="https://i.vimeocdn.com" />
        <link rel="preconnect" href="https://f.vimeocdn.com" />
        <link rel="dns-prefetch" href="https://vod-adaptive-ak.vimeocdn.com" />
      </head>
      <body
        className={`${inter.variable} ${garamond.variable} ${anzeigen.variable} ${basisMono.variable} antialiased`}
      >
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <BrowserChrome />
        <MotionProvider>
          <IntroProvider>
            <PageTransitionProvider>
              <SiteOnly>
                <CustomCursor />
                <IntroAnimation />
                <Header />
              </SiteOnly>
              <ContentWrapper>{children}</ContentWrapper>
              <SiteOnly>
                <FooterWrapper>
                  <Footer />
                </FooterWrapper>
                <DispatchSignup />
              </SiteOnly>
              <SiteAnalytics />
            </PageTransitionProvider>
          </IntroProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
