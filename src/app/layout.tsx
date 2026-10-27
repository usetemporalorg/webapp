import type { Metadata, Viewport } from "next";
import { Figtree, Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://usetemporal.org";
const TITLE = "Temporal | Borrow USDG against Stock Tokens at a fixed rate";
const DESCRIPTION =
  "Borrow USDG against Stock Tokens on Robinhood Chain at a fixed rate and term, funded peer to peer by several lenders at once. Fills, repayments and auctions are all recorded on-chain.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Temporal",
  },
  description: DESCRIPTION,
  applicationName: "Temporal",
  keywords: [
    "Temporal",
    "Robinhood Chain",
    "tokenized stocks",
    "RWA lending",
    "peer-to-peer lending",
    "USDG",
    "securities-backed lending",
    "DeFi",
  ],
  authors: [{ name: "Temporal", url: SITE_URL }],
  creator: "Temporal",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Temporal",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@usetemporalorg",
    creator: "@usetemporalorg",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f5f2",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${figtree.variable}`}>
      <body className="min-h-screen bg-porcelain text-night antialiased">{children}</body>
    </html>
  );
}
