import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { DemoProvider } from "@/store/DemoProvider";
import { CtaProvider } from "@/store/CtaProvider";
import { TourProvider } from "@/components/Tutorial";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import { Footer } from "@/components/Footer";
import { WelcomeModal } from "@/components/WelcomeModal";
import { CtaModals } from "@/components/CtaModals";
import { MobilePitch } from "@/components/MobilePitch";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "デモLeadQUEST — 攻めて受ける営業システム",
  description:
    "新規開拓の自動化（攻め）から、商談・受注・請求の管理（受け）まで。営業の全部をひとつにする LeadQUEST のデモ。",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full`}>
      <body className="min-h-full antialiased">
        <DemoProvider>
          <CtaProvider>
            <TourProvider>
              <div className="min-h-screen">
                <Sidebar />
                <main className="flex min-h-screen flex-col pb-20 pt-14 md:ml-60 md:pb-0 md:pt-0">
                  <TopBar />
                  <div className="flex-1">{children}</div>
                  <Footer />
                </main>
              </div>
              {/* PC専用のツアー案内。スマホでは出さない（代わりにMobilePitch） */}
              <div className="hidden md:block">
                <WelcomeModal />
              </div>
            </TourProvider>
            {/* スマホ幅だけに出る紹介1枚（md:hidden はコンポーネント側）。CtaProvider配下でCTAモーダルを開ける */}
            <MobilePitch />
            <CtaModals />
          </CtaProvider>
        </DemoProvider>
      </body>
    </html>
  );
}
