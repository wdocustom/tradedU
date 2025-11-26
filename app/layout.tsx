import type { Metadata } from "next";
import type React from "react";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "TradedU | AI for Homeowners & Contractors",
  description: "Ask questions, start projects, and find graded contractors with AI help.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-white/10 bg-slate-900/60 px-6 py-4 text-center text-sm text-slate-300">
              Built for beginners • TradedU
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
