import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#020617",
};

export const metadata: Metadata = {
  title: "Protap Paul | Junior Web Developer & Frontend Specialist",
  description:
    "Explore the portfolio of Protap Paul, an enthusiastic Web Developer specializing in Next.js, React, TypeScript, and modern web applications.",
  keywords: [
    "Protap Paul",
    "Protap",
    "Junior Web Developer",
    "Frontend Engineer",
    "Next.js Portfolio",
    "React Developer",
    "TypeScript",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Protap Paul" }],
  icons: {
    icon: "/main-Logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950 font-sans">
        {children}
      </body>
    </html>
  );
}
