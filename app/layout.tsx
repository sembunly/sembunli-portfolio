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

const title = "Sembunly - Backend Developer";
const description =
  "Sembunly, Backend Developer in Phnom Penh. Explore PHP, MySQL, EMR and API experience, software projects, education, and technical skills.";

export const metadata: Metadata = {
  metadataBase: new URL("https://bunli-it.site"),
  title,
  description,
  authors: [{ name: "Sem Bunly" }],
  creator: "Sem Bunly",
  keywords: [
    "Sem Bunly",
    "Sembunly",
    "Sem Bunly Developer",
    "Sem Bunly Software Developer",
    "Sem Bunly Backend Developer",
    "Bunli IT",
    "Sem Bunly Portfolio",
    "Software Developer Cambodia",
    "Backend Developer Cambodia",
    "Backend Developer Phnom Penh",
    "Software Engineering Student Cambodia",
    "PHP Developer Cambodia",
    "Java Spring Boot Developer",
    "Flutter Developer Cambodia",
    "EMR System Developer",
    "UDAYA Technology Developer",
    "BELTEI International University",
  ],
  alternates: { canonical: "/" },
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
