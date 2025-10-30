import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DriveSphere | Digital-first car buying platform",
    template: "%s · DriveSphere",
  },
  description:
    "Discover concierge-curated vehicles, on-demand virtual tours, and tailored financing with DriveSphere's digital-first automotive marketplace.",
  keywords: [
    "cars",
    "auto sales",
    "car marketplace",
    "vehicle inventory",
    "electric vehicles",
    "virtual test drive",
  ],
  openGraph: {
    title: "DriveSphere · Premium vehicles, expert-guided buying",
    description:
      "Browse verified inventory, schedule immersive tours, and secure tailored financing—all through DriveSphere's concierge automotive platform.",
    url: "https://agentic-5a3c1d0c.vercel.app",
    siteName: "DriveSphere",
    type: "website",
  },
  metadataBase: new URL("https://agentic-5a3c1d0c.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-slate-950 text-white antialiased`}
      >
        <div className="relative flex min-h-screen flex-col">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.2),_rgba(15,23,42,0.9))]" />
          <SiteHeader />
          <div className="flex-1 px-4 pb-24 pt-12 sm:px-6 lg:px-8">
            {children}
          </div>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
