import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

/* Self-hosted (latin subset) so builds never fetch from Google Fonts */
const instrumentSerif = localFont({
  variable: "--font-instrument-serif",
  src: [
    { path: "./fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const figtree = localFont({
  variable: "--font-figtree",
  src: "./fonts/Figtree-Variable.woff2",
  weight: "400 700",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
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
