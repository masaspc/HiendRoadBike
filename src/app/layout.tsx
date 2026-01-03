import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hi-End Road Bike Simulator | Tour de France Grade Build",
  description: "ツール・ド・フランス出場フレーム × 最高峰グループセットによるプロスペックのドリームバイク構築シミュレーター",
  keywords: ["road bike", "Shimano Dura-Ace", "SRAM RED", "Campagnolo Super Record", "Tour de France", "bike builder"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {children}
      </body>
    </html>
  );
}
