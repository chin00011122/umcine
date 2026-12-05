import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { Header } from "@/components/layout/header";
import { TmdbAttribution } from "@/components/layout/tmdb-attribution";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "UMCine", template: "%s | UMCine" },
  description: "영화를 찾아보고 평점과 북마크를 관리하는 UMCine입니다.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <Suspense fallback={<div className="sticky top-0 z-40 h-[72px] border-b border-slate-200 bg-white" />}>
            <Header />
          </Suspense>
          {children}
          <TmdbAttribution />
        </Providers>
      </body>
    </html>
  );
}
