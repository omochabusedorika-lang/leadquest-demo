"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { COMPANIES, TEMPLATES, LIST_FUNNELS, HERO_ID } from "@/lib/data";
import { APPROACH_META } from "@/lib/types";
import { useDemo } from "@/store/DemoProvider";

const ATK = "#2563eb";
const GREEN = "#059669";
type Tab = "collect" | "copy" | "send" | "phone" | "appt";

function ListDetailInner() {
  const sp = useSearchParams();
  const router = useRouter();
  const { sendMode, setSendMode, heroSent, sendHero, heroWon, winHero } = useDemo();

  const raw = sp.get("tab") ?? "collect";
  const tab = (["collect", "copy", "send", "phone", "appt"].includes(raw) ? raw : "collect") as Tab;
  const list = LIST_FUNNELS[0];

  const sentCount = heroSent ? 3 : 2;
  const apptCount = heroWon ? 1 : 0;

  const steps: { key: Tab; no: string; label: string; metric: string; done: boolean }[] = [
    { key: "collect", no: "1", label: "収集", metric: `${COMPANIES.length}`, done: true },
    { key: "copy", no: "2", label: "文面", metric: "完了", done: true },
    { key: "send", no: "3", label: "送信", metric: `${sentCount}`, done: sentCount > 0 },
    { key: "phone", no: "4", label: "電話", metric: "1", done: true },
    { key: "appt", no: "5", label: "アポ", metric: `${apptCount}`, done: apptCount > 0 },
  ];

  const go = (t: Tab) => router.push(`/lists/${list.id}?tab=${t}`);

  return (
    <div className="p-6 md:p-8">
      <div className="mb-3">
        <Link href="/lists" className="text-sm text-[var(--muted-fg)] hover:underline">← 営業リスト</Link>
      </div>
      <div className="mb-5 flex items-center gap-2">
        <h1 className="text-2xl font-extrabold tracking-tight">{list.name}</h1>
        <span className="rounded-lg bg-[var(--brand-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--brand-ink)]">詳細・編集</span>
        <span className="text-sm text-[var(--muted-fg)]">商材：{list.product}</span>
      </div>

      {/* 1段目：大ステップ */}
      <div className="mb-2 text-xs font-bold text-[var(--muted-fg)]">この案件の流れ（クリックで各ステップへ）</div>
      <div className="mb-5 flex items-stretch gap-2">
        {steps.map((s, i) => {
          const active = s.key === tab;
          return (
            <div key={s.key} className="flex flex-1 items-stretch">
              <button
                onClick={() => go(s.key)}
                className="relative flex flex-1 flex-col rounded-2xl border-2 p-4 text-left transition"
                style={{
                  borderColor: active ? ATK : s.done ? "#bbf7d0" : "var(--border)",
                  background: active ? "#eff6ff" : "#fff",
                  boxShadow: active ? "0 4px 14px rgba(37,99,235,.18)" : undefined,
                }}
              >
                {active && (
                  <span className="absolute -top-2.5 left-4 rounded-full px-2 py-0.5 text-[10px] font-bold text-white" style={{ background: ATK }}>
                    📍 今ここ
                  </span>
                )}
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full text-sm font-extrabold text-white" style={{ background: s.done ? "#16a34a" : active ? ATK : "#cbd5e1" }}>
                    {s.done ? "✓" : s.no}
                  </span>
                  <span className="text-[15px] font-extrabold">{s.label}</span>
                </div>
                <div className="mt-auto text-2xl font-extrabold leading-none" style={{ color: active ? ATK : s.done ? "#16a34a" : "#94a3b8" }}>
                  {s.metric}
                </div>
              </button>
              {i < steps.length - 1 && <div className="flex items-center px-1 text-xl font-bold text-[#cbd5e1]">›</div>}
            </div>
          );
        })}
      </div>

      {tab === "collect" && <CollectTab />}
      {tab === "copy" && <CopyTab />}
      {tab === "send" && (
        <SendTab
          sendMode={sendMode}
          setSendMode={setSendMode}
          heroSent={heroSent}
          sendHero={sendHero}
        />
      )}
      {tab === "phone" && <PhoneTab heroWon={heroWon} winHero={winHero} />}
      {tab === "appt" && <ApptTab heroWon={heroWon} />}
    </div>
  );
}

/* ── 収集 ── */
function CollectTab() {
  const boxes = [
    { icon: "🔍", t: "条件一括収集", d: "業種×エリアでまとめて収集", on: true },
    { icon: "📄", t: "CSV一括投入", d: "手持ちのCSVをAIが取込", on: false },
    { icon: "🔗", t: "URLから1社追加", d: "会社URLを貼るだけ", on: false },
  ];
  return (
    <div className="space-y-5">
      <div className="card p-4">
        <div className="mb-3 text-sm font-bold">収集方法</div>
        <div className="grid gap-2 sm:grid-cols-3">
          {boxes.map((b) => (
            <div key={b.t} className="rounded-xl border p-3 transition" style={{ borderColor: b.on ? ATK : "var(--border)", background: b.on ? "#eff6ff" : "#fff" }}>
              <div className="text-sm font-extrabold" style={{ color: b.on ? ATK : "#374151" }}>{b.icon} {b.t}</div>
              <div className="mt-0.5 text-[11px] text-[var(--muted-fg)]">{b.d}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#eff6ff] p-3">
          <span className="text-sm">エリア <b>東京都</b> ／ 業種 <b>製造業</b></span>
          <span className="ml-auto rounded-lg px-4 py-2 text-sm font-bold text-white" style={{ background: ATK }}>この条件で収集する</span>
        </div>
      </div>

      <div className="card overflow-hidden" data-tour="collected">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
          <div className="text-sm font-bold">収集された企業 <span className="rounded-full bg-[#eff6ff] px-2 py-0.5 text-xs font-bold" style={{ color: ATK }}>{COMPANIES.length}社</span></div>
          <div className="text-[11px] text-[var(--muted-fg)]">✨ 詳細取得でフォームURL・メール・担当者まで取得</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-left text-xs text-[var(--muted-fg)]">
                <th className="px-4 py-2.5 text-blue-600">企業NO</th>
                <th className="px-4 py-2.5">会社名</th>
                <th className="px-4 py-2.5">業種</th>
                <th className="px-4 py-2.5">アプローチ</th>
                <th className="px-4 py-2.5">電話</th>
              </tr>
            </thead>
            <tbody>
              {COMPANIES.map((c) => {
                const a = APPROACH_META[c.approach];
                return (
                  <tr key={c.id} className="border-b border-[var(--border)]/60 transition hover:bg-blue-50">
                    <td className="px-4 py-2.5"><span className="rounded-md bg-[#eff6ff] px-1.5 py-0.5 text-[11px] font-bold text-blue-600 tabular">#{c.no}</span></td>
                    <td className="px-4 py-2.5 font-bold">{c.name}</td>
                    <td className="px-4 py-2.5 text-[var(--muted-fg)]">{c.industry}</td>
                    <td className="px-4 py-2.5">
                      <span className="chip" style={{ background: a.bg, color: a.color }}>{a.stars} {a.label}</span>
                    </td>
                    <td className="px-4 py-2.5 tabular text-[var(--muted-fg)]">{c.phone}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── 文面 ── */
function CopyTab() {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-lg bg-white px-3 py-2 text-sm font-bold ring-1 ring-inset ring-[var(--border)]">① 📋 ターゲット・ルール設定</span>
        <span className="rounded-lg px-3 py-2 text-sm font-bold text-white" style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>② ✨ AI文面 生成 / 再生成</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2" data-tour="templates">
        {TEMPLATES.map((t) => (
          <div key={t.variant} className="card overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3" style={{ background: t.bg }}>
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg text-sm font-extrabold text-white" style={{ background: t.color }}>{t.variant}</span>
                <div>
                  <div className="text-sm font-extrabold" style={{ color: t.color }}>{t.label}</div>
                  <div className="text-[11px] text-[var(--muted-fg)]">{t.concept}</div>
                </div>
              </div>
              <div className="flex gap-1.5 text-[11px]">
                <span className="rounded-md bg-white/70 px-2 py-1 font-bold text-[var(--muted-fg)]">編集</span>
                <span className="rounded-md bg-white/70 px-2 py-1 font-bold text-[var(--muted-fg)]">再生成</span>
              </div>
            </div>
            <div className="p-4">
              <div className="mb-2 rounded-lg bg-[var(--background)] px-3 py-2 text-[13px] font-bold">件名：{t.subject}</div>
              <pre className="whitespace-pre-wrap font-sans text-[13px] leading-relaxed text-[var(--foreground)]/85">{t.body}</pre>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-[12px] text-[var(--muted-fg)]">
        ※ 文面の <b>{"{企業名}"}</b> や <b>{"{代表者名}"}</b> は、送信時に各社の情報へ自動で差し込まれます。
      </div>
    </div>
  );
}

/* ── 送信 ── */
function SendTab({
  sendMode, setSendMode, heroSent, sendHero,
}: {
  sendMode: "auto" | "manual";
  setSendMode: (m: "auto" | "manual") => void;
  heroSent: boolean;
  sendHero: () => void;
}) {
  const formCompanies = COMPANIES.filter((c) => c.formUrl);
  const manualCompanies = COMPANIES.filter((c) => !c.formUrl); // 自動で送れなかった先
  const isSent = (id: string) => id === HERO_ID ? heroSent : id === "c5" ? false : true;
  return (
    <div className="space-y-4">
      <div className="card p-4" data-tour="send-mode">
        <div className="mb-2 text-xs font-bold text-[var(--muted-fg)]">送信モード</div>
        <div className="grid gap-2 sm:grid-cols-2">
          {([["auto", "⚡ 全自動で送信", "条件に合う先へまとめて自動送信"], ["manual", "✋ 1件ずつ確認して送信", "内容を確認してから送信。最初はこちらでも安心"]] as const).map(([m, t, d]) => {
            const on = sendMode === m;
            return (
              <button key={m} onClick={() => setSendMode(m)} className="rounded-xl border p-3 text-left transition" style={{ borderColor: on ? ATK : "var(--border)", background: on ? "#eff6ff" : "#fff" }}>
                <div className="text-sm font-extrabold" style={{ color: on ? ATK : "#374151" }}>{t}</div>
                <div className="mt-0.5 text-[12px] text-[var(--muted-fg)]">{d}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card overflow-hidden" data-tour="send-hero">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3">
          <div className="text-sm font-bold">フォーム送信可能 <span className="rounded-full bg-[#eff6ff] px-2 py-0.5 text-xs font-bold" style={{ color: ATK }}>{formCompanies.length}社</span></div>
          <button onClick={sendHero} className="rounded-xl px-4 py-2 text-sm font-bold text-white" style={{ background: ATK }}>
            ▶ {sendMode === "auto" ? "一斉送信" : "確認して送信"}
          </button>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {formCompanies.map((c) => {
            const sent = isSent(c.id);
            return (
              <div key={c.id} className="flex items-center gap-3 px-4 py-3" style={sent ? { background: "#f0fdf4" } : undefined}>
                <span className="rounded-md bg-[#eff6ff] px-1.5 py-0.5 text-[11px] font-bold text-blue-600 tabular">#{c.no}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold">{c.name}</div>
                  <div className="truncate text-[11px] text-[var(--muted-fg)]">{c.formUrl}</div>
                </div>
                {c.id === HERO_ID && <span className="chip bg-[var(--brand-soft)] text-[var(--brand-ink)]">主役</span>}
                {sent ? (
                  <span className="chip text-white" style={{ background: GREEN }}>✓ 送信済</span>
                ) : (
                  <span className="chip bg-[#f3f4f6] text-[var(--muted-fg)]">未送信</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 手動送信待ち（自動で送れなかった先） */}
      <div className="card overflow-hidden" data-tour="manual-send">
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] px-4 py-3">
          <span className="text-sm font-bold">手動送信待ち</span>
          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-700">{manualCompanies.length}社</span>
          <span className="text-[11px] text-[var(--muted-fg)]">自動で送れなかった先も、ここから簡単に</span>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {manualCompanies.map((c) => (
            <div key={c.id} className="flex flex-wrap items-center gap-2 px-4 py-3">
              <span className="rounded-md bg-[#eff6ff] px-1.5 py-0.5 text-[11px] font-bold text-blue-600 tabular">#{c.no}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-bold">{c.name}</div>
                <div className="truncate text-[11px] text-[var(--muted-fg)]">{c.industry}</div>
              </div>
              <span className="rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 text-xs font-bold text-atk">🔗 フォームを開く</span>
              <span className="rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 text-xs font-bold text-atk">📋 文面をコピー</span>
              <span className="rounded-lg px-2.5 py-1.5 text-xs font-bold text-white" style={{ background: GREEN }}>✓ 送信済みにする</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── 電話 ── */
function PhoneTab({ heroWon, winHero }: { heroWon: boolean; winHero: () => void }) {
  const hero = COMPANIES.find((c) => c.id === HERO_ID)!;
  const callList = COMPANIES.filter((c) => c.id !== HERO_ID).slice(0, 3);
  const RESULTS = ["不在", "検討中", "NG", "アポ"];
  return (
    <div className="space-y-4">
      <div className="mb-1 flex flex-wrap gap-2">
        {["荷電前（かけ時）", "再架電待ち", "終了"].map((b, i) => (
          <span key={b} className="rounded-xl border px-4 py-2 text-sm font-bold" style={i === 0 ? { background: ATK, color: "#fff", borderColor: ATK } : { background: "#fff", color: "#374151", borderColor: "var(--border)" }}>
            {b} {i === 0 ? 3 : 0}
          </span>
        ))}
      </div>

      <div className="card overflow-hidden ring-2 ring-[#16a34a]/40" data-tour="make-appointment">
        <div className="border-b border-[#bbf7d0] bg-[#f0fdf4] px-4 py-2 text-[11px] font-extrabold text-[#16a34a]">🎉 自動送信への反応あり（＝アポ）</div>
        <div className="flex flex-wrap items-center gap-3 px-4 py-4">
          <span className="rounded-md bg-[#eff6ff] px-1.5 py-0.5 text-[11px] font-bold text-blue-600 tabular">#{hero.no}</span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-extrabold">{hero.name}</div>
            <div className="text-[12px] text-[var(--muted-fg)]">{hero.phone}・{hero.contact ?? hero.president}</div>
          </div>
          {heroWon ? (
            <div className="flex items-center gap-3">
              <span className="chip text-white" style={{ background: GREEN }}>✓ アポ獲得</span>
              <Link href="/lists/l1?tab=appt" className="rounded-xl px-4 py-2 text-sm font-bold text-white" style={{ background: GREEN }}>アポ一覧へ →</Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <a href={`tel:${hero.phone}`} className="rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs font-bold text-blue-600">☎ 発信</a>
              <button onClick={winHero} className="rounded-xl px-4 py-2 text-sm font-bold text-white" style={{ background: "linear-gradient(135deg,#2563eb,#16a34a)" }}>⚡ アポ獲得 → 記録</button>
            </div>
          )}
        </div>
      </div>

      <div className="card overflow-hidden" data-tour="phone-list">
        <div className="border-b border-[var(--border)] px-4 py-3 text-sm font-bold">架電リスト <span className="rounded-full bg-[#eff6ff] px-2 py-0.5 text-xs font-bold" style={{ color: ATK }}>{callList.length}件</span></div>
        <div className="divide-y divide-[var(--border)]">
          {callList.map((c) => (
            <div key={c.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
              <span className="rounded-md bg-[#eff6ff] px-1.5 py-0.5 text-[11px] font-bold text-blue-600 tabular">#{c.no}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-bold">{c.name}</div>
                <div className="truncate text-[12px] text-[var(--muted-fg)] tabular">{c.phone}</div>
              </div>
              <a href={`tel:${c.phone}`} className="rounded-lg border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-bold text-blue-600">☎ 発信</a>
              <div className="flex overflow-hidden rounded-lg text-[11px] font-bold ring-1 ring-inset ring-[var(--border)]">
                {RESULTS.map((r) => (
                  <span key={r} className="px-2 py-1.5" style={{ color: r === "アポ" ? GREEN : "#6b7280" }}>{r}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── アポ ── */
function ApptTab({ heroWon }: { heroWon: boolean }) {
  const hero = COMPANIES.find((c) => c.id === HERO_ID)!;
  return (
    <div className="card overflow-x-auto">
      <div className="px-4 pt-4 text-sm font-bold">🎯 アポ獲得 → 攻めから来たリード（受け）へ<span className="ml-2 text-xs text-[var(--muted-fg)]">登録すると受けの「案件リスト（リード取得）」に入ります</span></div>
      <table className="mt-2 w-full text-sm">
        <thead><tr className="border-b border-gray-200 text-left text-xs text-gray-400"><th className="px-4 py-3">企業NO</th><th className="px-4 py-3">企業名</th><th className="px-4 py-3">電話</th><th className="px-4 py-3 text-right">受けへ</th></tr></thead>
        <tbody>
          {heroWon ? (
            <tr className="border-b border-gray-50">
              <td className="px-4 py-3"><span className="rounded-md bg-[#eff6ff] px-1.5 py-0.5 text-[11px] font-bold text-blue-600 tabular">#{hero.no}</span></td>
              <td className="px-4 py-3 font-bold">{hero.name}</td>
              <td className="px-4 py-3 text-gray-600">{hero.phone}</td>
              <td className="px-4 py-3 text-right"><Link href="/deals" className="rounded-lg px-3 py-1.5 text-xs font-bold text-white" style={{ background: GREEN }}>受けのリードへ →</Link></td>
            </tr>
          ) : (
            <tr><td colSpan={4} className="px-4 py-10 text-center text-gray-400">まだアポはありません。電話フォローで「アポ」を記録すると、ここに来ます。</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function ListDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-[var(--muted-fg)]">読み込み中…</div>}>
      <ListDetailInner />
    </Suspense>
  );
}
