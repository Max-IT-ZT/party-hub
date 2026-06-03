import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteHeader from "@/components/site-header";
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
  title: "Party Hub",
  description: "Центр організації гулянок для вашої компанії",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/logo/logo.png", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    apple: "/logo/logo.png",
  },
  appleWebApp: {
    capable: true,
    title: "Party Hub",
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uk"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-950 text-slate-100">
        <div className="min-h-screen">
          <div className="mx-auto max-w-400 px-4 py-5 sm:px-6 lg:px-8">
            <SiteHeader />

            <main className="flex-1">{children}</main>

            <footer className="mt-8 rounded-[1.5rem] border border-white/10 bg-slate-900/80 p-5 text-center text-sm text-slate-400 shadow-lg shadow-slate-950/20">
              Party Hub — простий MVP для портфоліо. Після цього підключимо базу
              даних та авторизацію.
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
