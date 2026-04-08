import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import "@/app/globals.css";
import { cn } from "@/lib/utils/cn";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Nerd Spy 2.0",
  description:
    "Premium Amazon seller intelligence for finding profitable products with real demand signals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(bodyFont.variable, displayFont.variable, "min-h-screen font-sans")}>
        {children}
      </body>
    </html>
  );
}
