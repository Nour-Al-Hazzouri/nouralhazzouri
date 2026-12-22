import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Resume — Nour Al Hazzouri",
  description: "Resume of Nour Al Hazzouri.",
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
