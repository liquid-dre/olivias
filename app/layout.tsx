import type { Metadata, Viewport } from "next";
import { Inter, Fraunces, Dancing_Script } from "next/font/google";
import "./globals.css";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "opsz"],
});

const dancing = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://olivias-pizzeria.co.zw"),
  title: {
    default: `${SITE.name}, ${SITE.tagline} · ${SITE.city}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Olivia's",
    "Neapolitan pizza",
    "pizzeria Harare",
    "wood-fired pizza",
    "Highlands",
    "Mt Pleasant",
    "Oscar's",
  ],
  openGraph: {
    type: "website",
    title: `${SITE.name}, ${SITE.tagline}`,
    description: SITE.description,
    siteName: SITE.name,
    locale: "en_ZW",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 1500,
        alt: "A wood-fired Neapolitan margherita from Olivia's",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name}, ${SITE.tagline}`,
    description: SITE.description,
    images: ["/images/hero.jpg"],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#1e5631",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${dancing.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-text">
        <Loader />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
