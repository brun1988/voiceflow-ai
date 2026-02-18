import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VoiceFlow AI - AI Voice Agent for UK Businesses",
  description: "Automate your phone calls with intelligent AI. 24/7 virtual receptionist that qualifies leads, books appointments, and never sleeps.",
  keywords: "AI voice agent, virtual receptionist, phone automation, UK business, AI calls",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
