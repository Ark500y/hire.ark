import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";

import { CustomCursor } from "@/components/custom-cursor";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ARK | Premium AI Web Designer & Developer",
  description: "Award-winning premium AI Web Designer and Frontend Developer specializing in immersive digital experiences.",
  keywords: ["AI Web Designer", "Premium Web Design", "Frontend Developer", "Next.js", "Creative Developer", "Awwwards"],
  openGraph: {
    title: "ARK | Premium AI Web Designer & Developer",
    description: "Award-winning premium AI Web Designer and Frontend Developer specializing in immersive digital experiences.",
    url: "https://ark-portfolio.com",
    siteName: "ARK",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ARK | Premium AI Web Designer",
    description: "Award-winning premium AI Web Designer and Frontend Developer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} antialiased`}>
      <body className="bg-background text-foreground selection:bg-primary selection:text-white">
        <SmoothScroll>
          <CustomCursor />
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
