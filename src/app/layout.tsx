import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Naveed Khan — Program Manager & SAFe Practice Consultant",
  description:
    "20 years of software engineering, delivery, and product leadership. Program Manager at Core42. AWS AI Certified. SAFe Trainer.",
  keywords: [
    "Naveed Khan",
    "Program Manager",
    "SAFe",
    "Agile",
    "Core42",
    "Digital Transformation",
    "AWS AI",
  ],
  openGraph: {
    title: "Naveed Khan — Program Manager & SAFe Practice Consultant",
    description:
      "Strategic program leader with 20 years across aviation, gaming, and enterprise technology.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
