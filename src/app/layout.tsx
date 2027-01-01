import type { Metadata } from "next";
import { Chakra_Petch, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-chakra-petch",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thefaultline.xyz"),
  title: "FAULTLINE ($FAULT) — Every Sell Builds Pressure. Every Break Fires Back.",
  description:
    "An autonomous Solana seismic fee engine. Trading fees charge an on-chain Fault Chamber. Red candles build tectonic stress until the fault snaps — buying back, burning half, paying dip-buyers, and locking a rising Bedrock floor.",
  icons: {
    icon: "/brand/x-pfp.png",
    apple: "/brand/x-pfp.png",
  },
  openGraph: {
    url: "https://thefaultline.xyz",
    siteName: "FAULTLINE",
    title: "FAULTLINE ($FAULT) — Every Sell Builds Pressure. Every Break Fires Back.",
    description:
      "Solana seismic creator-fee engine: automated buyback & burn ruptures, Aftershock rewards for dip-buyers, and a permanent Bedrock floor.",
    type: "website",
    images: [
      {
        url: "/brand/x-banner-16x9-og.jpg",
        width: 1408,
        height: 768,
        alt: "FAULTLINE ($FAULT) — Every Sell Builds Pressure. Every Break Fires Back.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAULTLINE ($FAULT)",
    description: "Every Sell Builds Pressure. Every Break Fires Back.",
    images: ["/brand/x-banner-16x9-og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${chakraPetch.variable} ${ibmPlexMono.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-[#07080A] text-[#F3F6FA] antialiased selection:bg-[#E2FF32] selection:text-[#07080A]">
        {children}
      </body>
    </html>
  );
}
