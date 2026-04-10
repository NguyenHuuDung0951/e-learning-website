import type { Metadata } from "next";
import Link from "next/link";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkillBridge — Học trực tuyến chất lượng",
  description: "Nền tảng khóa học trực tuyến: Web, Mobile, AI. Học mọi lúc, mọi nơi.",
  openGraph: {
    title: "SkillBridge E-learning",
    description: "Khóa học trực tuyến từ chuyên gia trong ngành."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <Providers>
          <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
              <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold shadow-lg shadow-indigo-500/30">
                  S
                </span>
                <span>SkillBridge</span>
              </Link>
              <nav className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
                <Link
                  href="/"
                  className="rounded-full px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  Trang chủ
                </Link>
                <Link
                  href="/login"
                  className="rounded-full px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/sign-up"
                  className="rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 px-4 py-2 text-sm font-medium text-white shadow-md shadow-indigo-500/25 transition hover:brightness-110"
                >
                  Đăng ký
                </Link>
              </nav>
            </div>
          </header>
          {children}
        </Providers>
      </body>
    </html>
  );
}
