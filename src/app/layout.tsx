import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MathFlow | LGS, TYT ve AYT Matematik Platformu",
    template: "%s | MathFlow",
  },
  description:
    "PDF'den soru çözümüne, video anlatımdan streak ve rozet sistemine uzanan modern matematik çalışma platformu.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="tr"
      className={`${manrope.variable} ${sora.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full w-full flex-col">{children}</body>
    </html>
  );
}
