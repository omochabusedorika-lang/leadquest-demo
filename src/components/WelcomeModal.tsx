"use client";

import { useEffect, useState } from "react";
import { useTour } from "./Tutorial";

// URLを開いた最初に、画面中央に「LeadQUESTとは？」を出す。
// レイアウトは全ナビをまたいで保持されるので、これはページを開いた時（フルロード）に1回だけ出る。
// 役割＝TOPの引き：3つの「完全自動」で社長をワクワクさせ、デモツアーへ回す。

const AUTO_ROWS = [
  { label: "新規リスト収集", note: "狙った業種×エリアの企業を、1度の操作で最大300件！" },
  { label: "営業文面の作成", note: "AIが相手に合わせた文面を自動で作成" },
  { label: "営業メール送信", note: "各社のフォームへ、一度の操作で最大300件まで自動送信" },
];

const PAINS = ["新規リードが足りない…", "営業したいけど、時間がない…", "営業マンを雇う余裕がない…"];

export function WelcomeModal() {
  const [show, setShow] = useState(false);
  const { start, active } = useTour();

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 350);
    return () => clearTimeout(t);
  }, []);

  // ツアーが始まったら（どんな経路でも）二度と出さない
  useEffect(() => {
    if (active) setShow(false);
  }, [active]);

  if (!show || active) return null;

  const close = () => setShow(false);
  const startTour = () => { setShow(false); start(); };

  return (
    <div className="fixed inset-0 z-[75] flex items-start justify-center overflow-y-auto p-4">
      <div className="fixed inset-0" style={{ background: "rgba(30,20,10,0.62)" }} onClick={close} />
      <div className="relative my-auto w-full max-w-[640px] overflow-hidden rounded-3xl bg-[var(--surface)] shadow-2xl animate-fade-rise">
        {/* ヘッダー（グラデーション） */}
        <div className="px-6 pt-7 pb-6 text-center text-white" style={{ background: "linear-gradient(135deg,#2563eb 0%,#4f46e5 55%,#16a34a 140%)" }}>
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md">
            <img src="/logo-mark.png" alt="LeadQUEST" className="h-12 w-12 object-contain" />
          </div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold backdrop-blur">✨ LeadQUEST とは？</div>
          <h2 className="text-[24px] font-extrabold leading-snug md:text-[27px]">
            営業マンを増やさずに、<br />新規営業を「完全自動化」。
          </h2>
          <p className="mt-2 text-[12.5px] font-bold text-white/90">
            営業歴27年の現場経験から生まれた、業界最安級（月2万円〜）の営業システム
          </p>
        </div>

        {/* 本文 */}
        <div className="p-6 md:p-7 md:pt-6">
          {/* 3つの「完全自動」 */}
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            {AUTO_ROWS.map((r, i) => (
              <div key={r.label} className={`flex items-center gap-3 px-4 py-3.5 ${i > 0 ? "border-t border-[var(--border)]" : ""}`}>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[13px] font-extrabold text-white">✓</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[15px] font-extrabold leading-tight">{r.label}</div>
                  <div className="mt-0.5 text-[11.5px] text-[var(--muted-fg)]">{r.note}</div>
                </div>
                <span className="shrink-0 rounded-full px-3 py-1 text-[12px] font-extrabold text-white shadow-sm" style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}>
                  完全自動
                </span>
              </div>
            ))}
          </div>

          {/* パンチライン */}
          <p className="mt-4 text-center text-[18px] font-extrabold tracking-tight md:text-[20px]">
            社長（営業マン）は、<span style={{ color: "#2563eb" }}>クリックして待つだけ。</span>
          </p>

          {/* 課題への共感 → 解決宣言 */}
          <div className="mt-4 rounded-2xl bg-amber-50 px-4 py-3.5 text-[13px] leading-relaxed">
            {PAINS.map((p) => (
              <div key={p} className="font-bold text-[var(--foreground)]/85">「{p}」</div>
            ))}
            <div className="mt-1.5 font-extrabold text-orange-700">→ その悩み、LeadQUESTが今すぐ解決します。</div>
          </div>

          {/* PC推奨の注意書き（スマホではツアー表示が崩れるため）：スマホには強め、PCには控えめに表示 */}
          <div className="mt-4 rounded-xl bg-blue-50 px-4 py-2.5 text-center text-[12px] font-bold leading-relaxed text-blue-800 md:hidden">
            💻 本デモはPC専用設計です。<br />スマートフォンでは正しく表示されないため、PCでのご覧をお願いします。
          </div>

          <button
            onClick={startTour}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 text-[16px] font-extrabold text-white shadow-md transition hover:opacity-90"
            style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}
          >
            ▶ デモツアーを見る（3分）
          </button>
          <div className="mx-auto mt-3 hidden w-fit rounded-full bg-blue-50 px-5 py-1.5 text-center text-[13.5px] font-extrabold text-blue-800 md:block">
            💻 PC環境でのご覧を推奨します
          </div>
          <button onClick={close} className="mt-2 w-full rounded-xl px-5 py-2.5 text-sm font-bold text-[var(--muted-fg)] transition hover:text-[var(--foreground)]">
            自由に触ってみる
          </button>
        </div>
      </div>
    </div>
  );
}
