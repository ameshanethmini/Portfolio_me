import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Amesha Rajapaksha | Web Developer";
const description =
  "Amesha Rajapaksha is an IT undergraduate at SLIIT and Web Developer at E Media Solution in Sri Lanka. Portfolio covering React, Next.js, Laravel, MERN, cloud, and machine learning projects.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f8fb",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Amesha Rajapaksha",
  },
  description,
  applicationName: "Amesha Rajapaksha Portfolio",
  keywords: [
    "Amesha Rajapaksha",
    "Web Developer",
    "IT Undergraduate",
    "React Developer",
    "Next.js Developer",
    "Laravel Developer",
    "Full Stack Developer",
    "SLIIT",
    "Sri Lanka",
    "Maho",
    "Internship",
  ],
  authors: [{ name: "Amesha Rajapaksha", url: siteUrl }],
  creator: "Amesha Rajapaksha",
  publisher: "Amesha Rajapaksha",
  category: "portfolio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: siteUrl,
    title,
    description,
    siteName: "Amesha Rajapaksha Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-LK"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={`${geistSans.className} min-h-full flex flex-col`}>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
