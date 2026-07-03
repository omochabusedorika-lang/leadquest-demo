"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { DEALS, HERO_DEAL, COMPANY_BY_ID } from "@/lib/data";
import { DEAL_PHASES, yen, type Deal, type PhaseKey } from "@/lib/types";
import { useDemo } from "@/store/DemoProvider";

const ORANGE = "linear-gradient(135deg,#fb923c,#f97316)";

function DealsInner() {
  const sp = useSearchParams();
  const router = useRouter();
  const { heroWon } = useDemo();

  const deals: Deal[] = heroWon ? [HERO_DEAL, ...DEALS] : DEALS;
  const activePhase = (DEAL_PHASES.some((p) => p.key === sp.get("phase")) ? sp.get("phase") : "リード取得") as PhaseKey;

  const countOf = (phase: string) => deals.filter((d) => d.phase === phase).length;
  const phaseDeals = deals.filter((d) => d.phase === activePhase);

  return (
    <div className="p-6 md:p-8">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold tracking-tight">
          案件リスト <span className="text-base font-bold text-[var(--muted-fg)]">{deals.length}件</span>
        </h1>
        <span className="rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-sm" style={{ background: ORANGE }}>＋ 新規案件</span>
      </div>

      {/* 6フェーズのステッパー */}
      <div className="mb-3 text-xs font-bold text-[var(--muted-fg)]">フェーズ（クリックで切替）</div>
      <div className="mb-6 flex items-stretch gap-2" data-tour="phase-stepper">
        {DEAL_PHASES.map((p, i) => {
          const active = p.key === activePhase;
          const n = countOf(p.key);
          return (
            <div key={p.key} className="flex flex-1 items-stretch">
              <button
                onClick={() => router.push(`/deals?phase=${encodeURIComponent(p.key)}`)}
                className="relative flex flex-1 flex-col rounded-2xl border-2 p-3 text-left transition"
                style={{ borderColor: active ? p.color : "var(--border)", background: active ? p.bg : "#fff", boxShadow: active ? `0 4px 14px ${p.color}33` : undefined }}
              >
                <div className="mb-1 flex items-center gap-1.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-extrabold text-white" style={{ background: p.color }}>{p.no}</span>
                  <span className="text-[13px] font-extrabold leading-tight" style={{ color: active ? p.color : "#374151" }}>{p.key}</span>
                </div>
                <div className="mt-auto text-2xl font-extrabold leading-none" style={{ color: active ? p.color : "#94a3b8" }}>{n}</div>
              </button>
              {i < DEAL_PHASES.length - 1 && <div className="flex items-center px-0.5 text-lg font-bold text-[#cbd5e1]">›</div>}
            </div>
          );
        })}
      </div>

      {/* ①リード取得：攻めから来た新規 */}
      {activePhase === "リード取得" && heroWon && (
        <div className="card mb-5 p-4">
          <div className="mb-2 text-sm font-bold">🎯 攻めから来たリード（新規）</div>
          <div className="text-[13px] text-[var(--muted-fg)]">電話フォローでアポになった {COMPANY_BY_ID[HERO_DEAL.companyId].name} が、案件として入りました。</div>
        </div>
      )}

      {/* フェーズの案件一覧 */}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-xs text-gray-400">
              <th className="px-4 py-3 font-bold text-blue-600">企業NO</th>
              <th className="px-4 py-3 font-bold text-orange-600">案件番号</th>
              <th className="px-4 py-3">会社名</th>
              <th className="px-4 py-3">商材</th>
              <th className="px-4 py-3 text-right">金額</th>
              <th className="px-4 py-3">次回アクション</th>
            </tr>
          </thead>
          <tbody>
            {phaseDeals.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-gray-400">このフェーズの案件はありません。</td></tr>
            ) : (
              phaseDeals.map((d) => {
                const c = COMPANY_BY_ID[d.companyId];
                const isHero = d.id === HERO_DEAL.id;
                return (
                  <tr key={d.id} className="border-b border-gray-50 transition hover:bg-blue-50">
                    <td className="px-4 py-3"><span className="rounded-md bg-[#eff6ff] px-1.5 py-0.5 text-[11px] font-bold text-blue-600 tabular">#{c.no}</span></td>
                    <td className="px-4 py-3"><span className="rounded-md bg-orange-50 px-1.5 py-0.5 text-[11px] font-bold text-orange-600 tabular">#{d.no}</span></td>
                    <td className="px-4 py-3 font-bold">
                      {c.name}
                      {isHero && <span className="ml-2 chip text-white" style={{ background: "#16a34a" }}>攻めから来た新規</span>}
                    </td>
                    <td className="px-4 py-3 text-[var(--muted-fg)]">{d.product}</td>
                    <td className="px-4 py-3 text-right tabular font-bold">{d.amount ? yen(d.amount) : "—"}</td>
                    <td className="px-4 py-3 text-[var(--muted-fg)]">
                      {d.nextAction}
                      {d.nextActionDate && <span className="ml-1 text-xs text-[var(--danger)]">（{d.nextActionDate}）</span>}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex gap-2 text-sm">
        <Link href="/meetings" className="rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs font-bold text-emerald-700">🎙 打合せ投入</Link>
        <Link href="/documents" className="rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs font-bold text-emerald-700">🧾 見積・請求</Link>
      </div>
    </div>
  );
}

export default function DealsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-[var(--muted-fg)]">読み込み中…</div>}>
      <DealsInner />
    </Suspense>
  );
}
