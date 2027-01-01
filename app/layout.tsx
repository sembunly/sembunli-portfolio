import { Nav } from "@/src/components/Nav";
import "@/src/components/SplashScreen.css";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/src/config/site";
import "@/src/styles/portfolio.css";
import "@/src/styles/tokens.css";
import "@/src/styles/typography.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

const nunito = localFont({
  src: "../src/font/Nunito/Nunito-VariableFont_wght.ttf",
  variable: "--font-nunito",
  display: "swap",
});

const jetBrainsMono = localFont({
  src: "../src/font/JetBrainsMono/variable/JetBrainsMono[wght].ttf",
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: "100 800",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: "Sem Bunly", url: SITE_URL }],
  creator: "Sem Bunly",
  keywords: [
    "Sem Bunly",
    "Sembunly",
    "sembunly",
    "Sembunly Developer",
    "Sem Bunly Developer",
    "Sem Bunly Software Developer",
    "Sem Bunly Software developer",
    "Bunli IT",
    "Sem Bunly Portfolio",
    "Software Developer Cambodia",
    "Software developer Cambodia",
    "Software developer Phnom Penh",
    "Software Engineering Student Cambodia",
    "PHP Developer Cambodia",
    "Java Spring Boot Developer",
    "Flutter Developer Cambodia",
    "EMR System Developer",
    "UDAYA Technology Developer",
    "BELTEI International University",
  ],
  alternates: { canonical: SITE_URL },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icons/icon-32.png", type: "image/png", sizes: "32x32" }],
    apple: "/icons/icon-180.png",
  },
  appleWebApp: {
    capable: true,
    title: "Sembunly",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Sembunly Portfolio",
    title: SITE_TITLE,
    description:
      "Sembunly is Sem Bunly's Software developer portfolio. Explore projects, skills, and GitHub activity.",
    images: [
      { url: "/profile.jpg", alt: "Portrait of Sem Bunly, Software developer" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "Sembunly is Sem Bunly's Software developer portfolio, with projects, technical skills, and GitHub activity.",
    images: ["/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#049c63",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${nunito.variable} ${jetBrainsMono.variable}`}>
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
