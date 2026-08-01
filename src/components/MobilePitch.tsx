"use client";

import { useState } from "react";
import { useCta } from "@/store/CtaProvider";
import { PC_DEMO_URL } from "@/lib/config";

// ─────────────────────────────────────────────────────────────
// スマホ幅で開いた時だけ出す「紹介1枚」。
// 目的：スマホで来た人に良さを伝え、「本気で見るならPCで」と気持ちよく送る（＝売るための1枚）。
// PC(md以上)では md:hidden で一切出ない ＝ 既存のツアー体験はそのまま。
// z-[65]：アプリ本体(≤40)・ツアー(60)は覆い、CTAモーダル(70)は上に出せる高さ。
// ─────────────────────────────────────────────────────────────

const AUTO_ROWS = [
  { label: "新規リスト収集", note: "狙った業種×エリアの企業を、1度の操作で最大300件" },
  { label: "営業文面の作成", note: "AIが相手に合わせた文面を自動で2パターン作成" },
  { label: "営業メール送信", note: "各社のフォームへ、一度の操作で最大300件まで自動送信" },
];

const PAINS = ["新規リードが足りない…", "営業したいけど、時間がない…", "営業マンを雇う余裕がない…"];

const FLOW = ["新規開拓", "商談", "受注", "請求・入金"];

const BENEFITS = [
  { icon: "🤖", t: "24時間働く営業チーム", d: "人を増やさず、営業が回る仕組みに" },
  { icon: "🙌", t: "手作業から解放", d: "リスト集め・文面・送信の手間がゼロに" },
  { icon: "📈", t: "反応が返ってくる", d: "追いかけ回さなくても、向こうから" },
];

export function MobilePitch() {
  const { setOpen } = useCta();
  const [copied, setCopied] = useState(false);

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(PC_DEMO_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // クリップボード不可の端末：URLは画面に出ているので手入力してもらう
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[65] overflow-y-auto bg-[var(--background)] md:hidden">
      {/* ── 最上部バナー（常時表示・スクロールしても付いてくる） ── */}
      <div
        className="sticky top-0 z-10 flex items-center gap-3 px-4 py-2.5 text-white shadow-md"
        style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}
      >
        <span className="text-lg leading-none">📱</span>
        <div className="min-w-0 flex-1 leading-tight">
          <div className="text-[13px] font-extrabold">これはスマホ版ダイジェストです</div>
          <div className="text-[11px] font-bold text-white/90">💻 フル体験は PC でどうぞ（下に開き方あり）</div>
        </div>
      </div>

      <div className="mx-auto max-w-[520px] px-4 pb-10">
        {/* ── つかみ ── */}
        <div className="animate-fade-rise mt-4 overflow-hidden rounded-3xl bg-[var(--surface)] shadow-[var(--shadow)]">
          <div
            className="px-6 pt-7 pb-6 text-center text-white"
            style={{ background: "linear-gradient(135deg,#2563eb 0%,#4f46e5 55%,#16a34a 140%)" }}
          >
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md">
              <img src="/logo-mark.png" alt="LeadQUEST" className="h-12 w-12 object-contain" />
            </div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold backdrop-blur">
              ✨ LeadQUEST とは？
            </div>
            <h1 className="text-[23px] font-extrabold leading-snug">
              営業マンを増やさずに、<br />新規営業を「完全自動化」。
            </h1>
            <p className="mt-2 text-[12px] font-bold text-white/90">
              営業歴27年の現場から生まれた、<br />業界最安級（月2万円〜）の営業システム
            </p>
          </div>

          {/* 3つの「完全自動」 */}
          <div className="p-4">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
              {AUTO_ROWS.map((r, i) => (
                <div
                  key={r.label}
                  className={`flex items-center gap-3 px-3.5 py-3 ${i > 0 ? "border-t border-[var(--border)]" : ""}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[13px] font-extrabold text-white">
                    ✓
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-extrabold leading-tight">{r.label}</div>
                    <div className="mt-0.5 text-[11px] text-[var(--muted-fg)]">{r.note}</div>
                  </div>
                  <span
                    className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white shadow-sm"
                    style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
                  >
                    完全自動
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-center text-[16px] font-extrabold tracking-tight">
              社長（営業マン）は、<span style={{ color: "#2563eb" }}>クリックして待つだけ。</span>
            </p>
          </div>
        </div>

        {/* ── 悩み → 解決 ── */}
        <div className="mt-4 rounded-2xl bg-amber-50 px-4 py-4">
          {PAINS.map((p) => (
            <div key={p} className="text-[13px] font-bold text-[var(--foreground)]/85">
              「{p}」
            </div>
          ))}
          <div className="mt-2 text-[14px] font-extrabold text-orange-700">
            → その悩み、LeadQUESTが今すぐ解決します。
          </div>
        </div>

        {/* ── 攻め → 受けが一本 ── */}
        <div className="mt-4 rounded-2xl bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)]">
          <div className="text-[11px] font-extrabold tracking-wide text-[var(--muted-fg)]">
            ⚔ 攻め ＋ 📥 受け ＝ 営業の全部が一本に
          </div>
          <div className="mt-3 flex items-center justify-between gap-1">
            {FLOW.map((f, i) => (
              <div key={f} className="flex flex-1 items-center gap-1">
                <span className="flex-1 rounded-lg bg-[var(--background)] py-2 text-center text-[11px] font-extrabold text-[var(--foreground)]">
                  {f}
                </span>
                {i < FLOW.length - 1 && <span className="shrink-0 text-[10px] text-[var(--muted-fg)]">→</span>}
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-[12px] text-[var(--muted-fg)]">
            新規開拓から受注・請求まで、1つのシステムで。「あの件どうなった？」がなくなる。
          </p>
        </div>

        {/* ── ベネフィット ── */}
        <div className="mt-4 grid gap-2.5">
          {BENEFITS.map((b) => (
            <div key={b.t} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3 shadow-[var(--shadow-sm)]">
              <span className="text-2xl leading-none">{b.icon}</span>
              <div className="min-w-0">
                <div className="text-[14px] font-extrabold leading-tight">{b.t}</div>
                <div className="mt-0.5 text-[11.5px] text-[var(--muted-fg)]">{b.d}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── 料金 ── */}
        <div className="mt-4">
          <div className="rounded-2xl p-4 text-center text-white shadow-sm" style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
            <div className="text-[11px] font-bold opacity-90">LeadQUEST 基本（攻め）</div>
            <div className="mt-0.5 text-3xl font-extrabold">月2万円</div>
            <div className="text-[11px] opacity-90">＋メンバー追加 5,000円 / 人</div>
          </div>
          <div className="mt-2 rounded-2xl border-2 border-amber-300 bg-amber-50 p-3 text-center">
            <div className="text-[12px] font-extrabold text-amber-700">🎁 2026年9月1日まで｜導入初期・感謝価格</div>
            <div className="mt-0.5 text-[11px] font-bold leading-relaxed text-amber-800/90">
              この期間に導入した会社様は、<b>以降もずっとこの価格</b>。今が一番おトクです。
            </div>
          </div>
        </div>

        {/* ── 締めCTA（主役＝PC誘導） ── */}
        <div className="mt-5 rounded-3xl border-2 border-[var(--brand)]/30 bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
          <div className="text-center">
            <div className="text-3xl">💻</div>
            <h2 className="mt-1 text-[18px] font-extrabold leading-snug">
              本番のデモは、<br />パソコンでご体験ください
            </h2>
            <p className="mt-1.5 text-[12px] text-[var(--muted-fg)]">
              全19ステップのガイド付きツアーで、実際に動く画面をそのまま歩けます。
            </p>
          </div>

          {/* PCで開くURL（大きく・コピーできる） */}
          <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-3">
            <div className="text-[10px] font-bold text-[var(--muted-fg)]">PCのブラウザでこのURLを開く</div>
            <div className="mt-1 break-all text-[14px] font-extrabold text-[var(--brand-ink)]">{PC_DEMO_URL}</div>
            <button
              onClick={copyUrl}
              className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-[14px] font-extrabold text-white shadow-sm transition hover:opacity-90"
              style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}
            >
              {copied ? "✓ コピーしました！PCに貼り付けて開いてください" : "🔗 リンクをコピー（PCに送る）"}
            </button>
          </div>

          {/* 既存CTA（今すぐ使う / 相談 / FAQ） */}
          <div className="mt-4 space-y-2">
            <button
              onClick={() => setOpen("signup")}
              className="flex w-full items-center justify-center gap-1.5 rounded-2xl px-4 py-3.5 text-[15px] font-extrabold text-white shadow-md transition hover:opacity-90"
              style={{ background: "linear-gradient(135deg,#fb923c,#f97316)" }}
            >
              🚀 今すぐ使う（お申し込み）
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setOpen("consult")}
                className="rounded-xl border-2 border-[var(--brand)] bg-white px-2 py-2.5 text-[13px] font-extrabold text-[var(--brand-ink)] transition hover:bg-[var(--brand-soft)]"
              >
                💬 相談したい
              </button>
              <button
                onClick={() => setOpen("faq")}
                className="rounded-xl border border-[var(--border)] bg-white px-2 py-2.5 text-[13px] font-bold text-[var(--muted-fg)] transition hover:text-[var(--brand-ink)]"
              >
                ❓ よくある質問
              </button>
            </div>
          </div>
        </div>

        {/* ── 注記 ── */}
        <p className="mt-6 text-center text-[10px] leading-relaxed text-[var(--muted-fg)]">
          合同会社サンボックス ／ ※ 本ページはデモです。掲載の企業・数値はすべてサンプルです。
        </p>
      </div>
    </div>
  );
}
