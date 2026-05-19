import { Geist, Geist_Mono } from "next/font/google";
import { Roboto } from 'next/font/google';
import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "DRIP",
  description: "",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-background text-foreground overflow-auto">
        {children}
      </body>
    </html>
  );
}