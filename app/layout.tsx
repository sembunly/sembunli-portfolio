import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "@/src/styles/tokens.css";
import "@/src/styles/typography.css";
import "@/src/styles/portfolio.css";
import "@/src/components/SplashScreen.css";
import "./globals.css";

const nunito = localFont({
  src: "../src/font/Nunito/Nunito-VariableFont_wght.ttf",
  variable: "--font-nunito",
  display: "swap",
  weight: "200 1000",
});

const title = "Sembunly (Sem Bunly) | Backend Developer & Software Engineering Student";
const description =
  "Sembunly is the portfolio of Sem Bunly, a Backend Developer and Software Engineering student in Phnom Penh, Cambodia. Explore projects, technical skills, GitHub activity, and contact details.";

export const metadata: Metadata = {
  metadataBase: new URL("https://bunli-it.site"),
  title,
  description,
  authors: [{ name: "Sem Bunly" }],
  creator: "Sem Bunly",
  keywords: [
    "Sembunly",
    "Sembunly Developer",
    "Sem Bunly",
    "Sem Bunly developer",
    "Backend Developer Phnom Penh",
    "Software Engineering Student Cambodia",
  ],
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/icons/icon-180.png",
  },
  appleWebApp: {
    capable: true,
    title: "Sembunly",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Sembunly Portfolio",
    title,
    description:
      "Sembunly is Sem Bunly's Backend Developer portfolio. Explore projects, skills, and GitHub activity.",
    images: [{ url: "/man1.png", alt: "Portrait of Sem Bunly, Backend Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Sembunly is Sem Bunly's Backend Developer portfolio, with projects, technical skills, and GitHub activity.",
    images: ["/man1.png"],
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

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={nunito.variable}>
      <body>{children}</body>
    </html>
  );
}
