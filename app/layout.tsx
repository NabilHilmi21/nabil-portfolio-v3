import type { Metadata } from "next";
import { EB_Garamond, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import CursorGlow from "@/components/cursor-glow";

const inter = Inter({subsets:['latin'],variable:'--font-inter'});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nabil Hilmi",
  description: "Nabil Hilmi's Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <html
      lang="en"
      className={cn(
        "h-full dark antialiased font-mono selection:bg-zinc-700",
        inter.variable,
        ebGaramond.variable,
        geistMono.variable
      )}
    >
      <meta name="google-site-verification" content="vxeV7NZ5BZ5IvYPtP0nf1Lb4gK30v2THmULiYRMO6Sw" />
      <body className="min-h-full flex flex-col">
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
