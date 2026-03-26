import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { TooltipProvider } from "@/components/ui/tooltip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EV India 2026: Electric Vehicle Adoption Explorer",
  description: "A professional EDA dashboard exploring the growth of electric vehicles in India from 2020 to 2026. Created by Niranjan.",
};

import { GlobalBackground } from "@/components/layout/GlobalBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground overflow-x-hidden`}
      >
        <GlobalBackground />
        <TooltipProvider>
          <LoadingScreen />
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 lg:ml-64 relative overflow-y-auto">
              <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
              {children}
            </main>
          </div>
        </TooltipProvider>
      </body>
    </html>
  );
}

