import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../../scrollcraft/builds/yousef-hegazy/scrollcraft.css";
import "../globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], preload: false });

export const metadata: Metadata = {
  title: "Yousef Hegazy | Senior Full Stack Engineer",
  description: "Selected work in full stack engineering, solution architecture, and AI integration by Yousef Hegazy.",
  openGraph: {
    title: "Yousef Hegazy | Senior Full Stack Engineer",
    description: "Selected work in full stack engineering, solution architecture, and AI integration.",
    type: "website",
    locale: "en_US",
  },
};

export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr" className={`${geist.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
