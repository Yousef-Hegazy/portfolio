import type { Metadata } from "next";
import { Geist, Noto_Sans_Arabic } from "next/font/google";
import "../../scrollcraft/builds/yousef-hegazy/scrollcraft.css";
import "../globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"], preload: false });
const noto = Noto_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"] });

export const metadata: Metadata = {
  title: "يوسف حجازي | مهندس برمجيات أول",
  description: "أعمال يوسف حجازي في تطوير المنصات البلدية والأسواق الإلكترونية وإضافة ميزات الذكاء الاصطناعي إلى المنتجات البرمجية.",
  openGraph: {
    title: "يوسف حجازي | مهندس برمجيات أول",
    description: "أعمال مختارة في تطوير المنصات البلدية والأسواق الإلكترونية.",
    type: "website",
    locale: "ar_SA",
  },
};

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${noto.variable} ${geist.variable}`}>
      <body>{children}</body>
    </html>
  );
}
