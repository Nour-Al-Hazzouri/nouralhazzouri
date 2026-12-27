import type { Metadata } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import localFont from "next/font/local";
import { SkipLink } from "@nour/ui";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-atkinson",
});

const handwriting = localFont({
  src: "../../../../packages/ui/fonts/nour-handwriting.woff2",
  display: "swap",
  variable: "--font-handwriting",
  fallback: ["Segoe Print", "cursive"],
});

export const metadata: Metadata = {
  title: "Nour Al Hazzouri",
  description: "Personal website and portfolio of Nour Al Hazzouri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${atkinson.variable} ${handwriting.variable}`}>
      <body>
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
