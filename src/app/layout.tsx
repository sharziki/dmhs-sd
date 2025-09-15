import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "duPont Manual Speech & Debate",
  description: "Join a state and national powerhouse building communicators and leaders.",
};

import { Providers } from "./providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-dvh bg-neutral-950 text-neutral-100 relative overflow-x-clip`}
      >
        {/* Ambient background */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {/* subtle grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"></div>
          {/* aurora blobs */}
          <div className="aurora absolute -top-24 left-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 rounded-full blur-3xl opacity-40" />
          <div className="aurora absolute top-1/3 -left-24 h-[40vmax] w-[40vmax] rounded-full blur-3xl opacity-30" />
        </div>

        {/* Navigation */}
        <nav className="fixed top-0 inset-x-0 z-50">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mt-4 rounded-full border border-white/10 bg-white/5 backdrop-blur supports-[backdrop-filter]:bg-white/5">
              <div className="flex items-center justify-between px-5 py-3">
                <Link href="/" className="text-sm md:text-base font-semibold tracking-tight">
                  duPont Manual Speech & Debate
                </Link>
                <div className="hidden md:flex items-center gap-6 text-sm text-neutral-300">
                  <Link className="hover:text-white transition-colors" href="/ld">LD</Link>
                  <Link className="hover:text-white transition-colors" href="/pf">PF</Link>
                  <Link className="hover:text-white transition-colors" href="/congress">Congress</Link>
                  <Link className="hover:text-white transition-colors" href="/speech">Speech</Link>
                  <Link className="hover:text-white transition-colors" href="/results">Results</Link>
                  <Link className="hover:text-white transition-colors" href="/events">Events</Link>
                  <Link className="hover:text-white transition-colors" href="/contact">Contact</Link>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href="/join"
                    className="relative inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white transition active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 focus-visible:ring-white/40"
                  >
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 opacity-90 animate-aura" />
                    <span className="relative">Join the Team</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <Providers>
          <main className="pt-24">{children}</main>
          <footer className="mt-24 border-t border-white/10">
            <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-neutral-400">
              © {new Date().getFullYear()} duPont Manual Speech & Debate. All rights reserved.
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
