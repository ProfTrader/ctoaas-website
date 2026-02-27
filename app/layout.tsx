import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "CTOaaS — CTO as a Service | Ship instead of fire-fighting",
  description:
    "One dashboard. Your technical reality, competition, ideas, and to-dos. AI + human verification. Stop tinkering. Start shipping.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${sourceSans.variable}`}>
      <body className="min-h-screen font-sans antialiased bg-background text-foreground">
        {/* Analytics: add GTM, Plausible, or your script here */}
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
