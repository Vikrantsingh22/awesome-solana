import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "AwesomeSolana | Curated Solana Open Source Projects",
  description:
    "A curated directory of actively maintained open-source projects in the Solana ecosystem. Discover, explore, and contribute to Solana development.",
  keywords: [
    "Solana",
    "Open Source",
    "AwesomeSolana",
    "Web3",
    "Blockchain",
    "Crypto",
    "DeFi",
    "NFTs",
    "Rust",
    "Anchor",
  ],
  authors: [{ name: "AwesomeSolana Contributors" }],
  openGraph: {
    title: "AwesomeSolana | Curated Solana Open Source Projects",
    description:
      "A live directory of actively maintained Solana open-source projects. Perfect for builders, contributors, and explorers in the Solana ecosystem.",
    url: "https://awesomesolana.vercel.app/",
    siteName: "AwesomeSolana",
    images: [
      {
        url: "https://awesomesolana.vercel.app/awesome-solana.png",
        width: 1200,
        height: 630,
        alt: "AwesomeSolana Project Directory",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
