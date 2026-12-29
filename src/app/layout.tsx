import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

type RootLayoutProps = {
  readonly children: ReactNode;
};

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tanmay Kulkarni | Portfolio",
  description: "Welcome to my portfolio!",
  icons: {
    icon: "./favicon.svg",
  },
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${inter.className} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
