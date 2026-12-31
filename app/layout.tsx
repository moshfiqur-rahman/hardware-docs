import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Inter, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hardware Repairing Docs",
  description: "Computer Hardware ও Chip-Level Repairing বাংলা ডকুমেন্টেশন",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#11110f",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${inter.variable} ${notoSansBengali.variable}`}>
      <body className="overflow-x-clip">
        <header className="site-header sticky top-0 z-20 bg-[#11110f]/95 backdrop-blur-sm border-b border-[#2a2a27]">
          <div className="site-container flex items-center min-h-[var(--header-h)]">
            <Link
              href="/docs/1/1"
              className="inline-flex items-center gap-1.5 font-semibold tracking-tight text-[clamp(1.2rem,1rem+0.6vw,1.65rem)] min-[1920px]:text-[1.8rem] min-[2560px]:text-[2.1rem] text-[#e8e8e3] hover:text-white transition-colors"
            >
              Hardware <span className="text-[#a1a19a]">Docs</span>
            </Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
