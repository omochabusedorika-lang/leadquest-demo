"use client";

import { useCta } from "@/store/CtaProvider";

const ORANGE = "linear-gradient(135deg,#fb923c,#f97316)";

// variant="header"  … ヘッダー右上（大きめ・目立たせる）
// variant="sidebar" … 左メニュー下段（常設・大きめ）
// variant="closing" … ツアー締め（4ボタン）
export function CtaButtons({
  variant,
  onRestart,
}: {
  variant: "header" | "sidebar" | "closing";
  onRestart?: () => void;
}) {
  const { setOpen } = useCta();

  if (variant === "header") {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={() => setOpen("signup")}
          className="rounded-full px-4 py-2 text-sm font-extrabold text-white shadow-md ring-2 ring-orange-200 transition hover:opacity-90"
          style={{ background: ORANGE }}
        >
          🚀 今すぐ使う
        </button>
        <button
          onClick={() => setOpen("consult")}
          className="rounded-full border-2 border-[var(--brand)] bg-white px-4 py-2 text-sm font-extrabold text-[var(--brand-ink)] transition hover:bg-[var(--brand-soft)]"
        >
          💬 相談したい
        </button>
        <button
          onClick={() => setOpen("faq")}
          className="rounded-full border border-[var(--border)] bg-white px-3.5 py-2 text-sm font-bold text-[var(--muted-fg)] transition hover:text-[var(--brand-ink)]"
        >
          ❓ よくある質問
        </button>
      </div>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className="space-y-2">
        <button
          onClick={() => setOpen("signup")}
          className="flex w-full items-center justify-center gap-1.5 rounded-2xl px-4 py-3.5 text-[15px] font-extrabold text-white shadow-md transition hover:opacity-90"
          style={{ background: ORANGE }}
        >
          🚀 今すぐ使う
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setOpen("consult")}
            className="rounded-xl border-2 border-[var(--brand)] bg-white px-2 py-2.5 text-xs font-extrabold text-[var(--brand-ink)] transition hover:bg-[var(--brand-soft)]"
          >
            💬 相談したい
          </button>
          <button
            onClick={() => setOpen("faq")}
            className="rounded-xl border border-[var(--border)] bg-white px-2 py-2.5 text-xs font-bold text-[var(--muted-fg)] transition hover:text-[var(--brand-ink)]"
          >
            ❓ よくある質問
          </button>
        </div>
      </div>
    );
  }

  // closing
  return (
    <div className="mt-4 grid grid-cols-2 gap-2">
      <button
        onClick={() => setOpen("signup")}
        className="col-span-2 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:opacity-90"
        style={{ background: ORANGE }}
      >
        🚀 今すぐ使う（お申し込み）
      </button>
      <button
        onClick={() => setOpen("consult")}
        className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-[var(--brand)] bg-white px-4 py-2.5 text-sm font-extrabold text-[var(--brand-ink)] transition hover:bg-[var(--brand-soft)]"
      >
        💬 相談したい
      </button>
      <button
        onClick={() => setOpen("faq")}
        className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-sm font-bold transition hover:bg-[var(--brand-soft)]"
      >
        ❓ よくある質問
      </button>
      <button
        onClick={onRestart}
        className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-[var(--muted-fg)] transition hover:text-[var(--brand-ink)]"
      >
        ↺ もう一度、最初から見る
      </button>
    </div>
  );
}
