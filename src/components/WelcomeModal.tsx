"use client";

import { useEffect, useState } from "react";
import { useTour } from "./Tutorial";

// URLを開いた最初に、画面中央に「LeadQUESTとは？」を出す。
// レイアウトは全ナビをまたいで保持されるので、これはページを開いた時（フルロード）に1回だけ出る。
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
      <div className="fixed inset-0" style={{ background: "rgba(30,20,10,0.6)" }} onClick={close} />
      <div className="relative my-auto w-full max-w-md overflow-hidden rounded-3xl bg-[var(--surface)] shadow-2xl animate-fade-rise">
        {/* ヘッダー（グラデーション） */}
        <div className="px-6 pt-7 pb-6 text-center text-white" style={{ background: "linear-gradient(135deg,#2563eb 0%,#4f46e5 55%,#16a34a 140%)" }}>
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-xl font-extrabold backdrop-blur">LQ</div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold backdrop-blur">✨ LeadQUEST とは？</div>
          <h2 className="text-[22px] font-extrabold leading-snug">
            新規開拓から受注・請求まで。<br />面倒な営業が、止まらず回る。
          </h2>
        </div>

        {/* 本文 */}
        <div className="p-6">
          <p className="text-center text-sm leading-relaxed text-[var(--foreground)]/80">
            リスト収集・個社ごとの文面・追客・商談・見積作成まで──<br />
            <b className="text-[var(--foreground)]">まるごと3分で体験</b>できます。
          </p>

          <button
            onClick={startTour}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 text-[15px] font-extrabold text-white shadow-md transition hover:opacity-90"
            style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}
          >
            ▶ 3分で体験する
          </button>
          <button onClick={close} className="mt-2 w-full rounded-xl px-5 py-2.5 text-sm font-bold text-[var(--muted-fg)] transition hover:text-[var(--foreground)]">
            自由に触ってみる
          </button>
        </div>
      </div>
    </div>
  );
}
