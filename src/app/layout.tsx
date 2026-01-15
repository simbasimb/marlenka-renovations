import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// Body font - clean, modern sans-serif
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Heading font - elegant serif for luxury feel
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://marlenkarenovations.com"
  ),
  title: {
    default: "Marlenka Renovations | Luxury Tile Installation Vancouver",
    template: "%s | Marlenka Renovations",
  },
  description:
    "Premium tile installation and renovation services in West Vancouver, North Vancouver, and Kitsilano. Expert craftsmanship for bathrooms, kitchens, pools, and more. 1-year warranty included.",
  keywords: [
    "tile installation Vancouver",
    "luxury tile contractor",
    "bathroom renovation West Vancouver",
    "kitchen tiling North Vancouver",
    "Kitsilano tile installer",
    "pool tile installation",
    "jacuzzi tiling",
    "sauna tile",
    "waterproofing Vancouver",
    "tile setter Vancouver",
  ],
  authors: [{ name: "Marlenka Renovations" }],
  creator: "Marlenka Renovations",
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://marlenkarenovations.com",
    siteName: "Marlenka Renovations",
    title: "Marlenka Renovations | Luxury Tile Installation Vancouver",
    description:
      "Premium tile installation and renovation services in West Vancouver, North Vancouver, and Kitsilano. Expert craftsmanship with 1-year warranty.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Marlenka Renovations - Luxury Tile Installation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marlenka Renovations | Luxury Tile Installation Vancouver",
    description:
      "Premium tile installation and renovation services in Vancouver's finest neighborhoods.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
