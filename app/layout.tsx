import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Portfolio of Kaushik Kumar Venkatesan Premkumar — Machine Learning Engineer in London. Computer vision, tabular ML, time-series forecasting, and applied AI projects with live demos.";

export const metadata: Metadata = {
  title: `${site.name} — ${site.title}`,
  description,
  metadataBase: new URL("https://kaushikkumarvp.vercel.app"),
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} — ${site.title}`,
    description,
    url: "https://kaushikkumarvp.vercel.app",
    siteName: site.name,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.title}`,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="flex min-h-screen w-full flex-col bg-zinc-950 text-zinc-100">
        {children}
      </body>
    </html>
  );
}
