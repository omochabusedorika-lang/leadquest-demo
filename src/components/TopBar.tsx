"use client";

import { useRouter } from "next/navigation";
import { useDemo } from "@/store/DemoProvider";
import { TourStartButton } from "./Tutorial";
import { CtaButtons } from "./CtaButtons";

// PC上部バー：左=デモ操作（ツアー・リセット）／右=常設CTA（今すぐ使う・相談したい・よくある質問）
export function TopBar() {
  const { resetDemo } = useDemo();
  const router = useRouter();

  const onReset = () => {
    resetDemo();
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-20 hidden h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--background)]/85 px-6 backdrop-blur md:flex">
      <div className="flex items-center gap-2">
        <span className="chip bg-amber-100 text-amber-700">DEMO</span>
        <TourStartButton />
        <button
          onClick={onReset}
          className="rounded-full border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-bold text-[var(--muted-fg)] transition hover:text-[var(--brand-ink)]"
          title="デモを初期状態に戻します"
        >
          ↺ リセット
        </button>
      </div>

      <CtaButtons variant="header" />
    </header>
  );
}
