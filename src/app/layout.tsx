import type { Metadata } from "next";
import { Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Graphic Designer Portfolio | Creative & Strategic Design",
  description:
    "Portfolio of a graphic designer specializing in visual identity, social media, and print. Bold, minimalist, and strategic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-black font-sans text-white">
        {children}
      </body>
    </html>
  );
}
