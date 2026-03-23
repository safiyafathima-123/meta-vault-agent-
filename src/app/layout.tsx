import type { Metadata } from "next";
import "./globals.css";
import { WalletProvider } from "@/context/WalletContext";

export const metadata: Metadata = {
  title: "Meta-Vault Intelligence Agent",
  description: "Autonomous DeFi capital allocation on Hedera via Bonzo Finance vaults",
  themeColor: "#0A0B0F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-[#0A0B0F] text-[#F0F2F8]">
        <WalletProvider>
          {children}
        </WalletProvider>
      </body>
    </html>
  );
}
