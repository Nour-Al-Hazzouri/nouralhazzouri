import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
