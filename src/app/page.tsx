import Link from "next/link";
import { TourStartHero } from "@/components/Tutorial";
import { LIST_FUNNELS, DEALS, TODOS } from "@/lib/data";
import { jdate } from "@/lib/types";

const ATK = "#2563eb";
const INB = "#059669";

function Stat({ label, n, accent }: { label: string; n: number; accent: string }) {
  return (
    <div className="card p-4">
      <div className="text-xs text-[var(--muted-fg)]">{label}</div>
      <div className="mt-1 text-3xl font-extrabold leading-none" style={{ color: accent }}>{n}</div>
    </div>
  );
}

export default function Home() {
  const atk = LIST_FUNNELS.reduce(
    (a, f) => ({ collected: a.collected + f.collected, sent: a.sent + f.sent, responded: a.responded + f.responded }),
    { collected: 0, sent: 0, responded: 0 }
  );
  const active = DEALS.filter((d) => d.phase !== "失注" && d.phase !== "成約");
  const inMeeting = DEALS.filter((d) => ["初回面談済", "提案済", "検討中"].includes(d.phase));
  const won = DEALS.filter((d) => d.phase === "成約");
  const name = "佐藤";

  return (
    <div className="p-6 md:p-8">
      <div data-tour="home-intro">
        <h1 className="text-2xl font-extrabold tracking-tight">こんにちは、{name}さん 👋</h1>
        <p className="mb-4 text-sm text-[var(--muted-fg)]">
          マスター収集 <b className="text-[var(--foreground)]">{atk.collected}社</b>　進行中の案件{" "}
          <b className="text-[var(--foreground)]">{active.length}件</b>　受注{" "}
          <b className="text-[var(--foreground)]">{won.length}件</b>
        </p>

        {/* ガイドツアー導線（デモ） */}
        <div className="mb-7 flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--border)] bg-white p-4 shadow-[var(--shadow-sm)]">
          <div className="flex-1">
            <div className="text-sm font-extrabold">はじめての方へ — 3分でわかるガイドツアー</div>
            <div className="text-xs text-[var(--muted-fg)]">攻め（新規開拓）から受け（受注・請求）まで、一連の流れをご案内します。</div>
          </div>
          <TourStartHero />
        </div>
      </div>

      <div className="mb-3 text-[11px] font-bold tracking-wide" style={{ color: ATK }}>⚔ 攻め（アウトバウンド）</div>
      <div className="mb-6 grid grid-cols-3 gap-4">
        <Stat label="収集（企業）" n={atk.collected} accent={ATK} />
        <Stat label="送信済み" n={atk.sent} accent={ATK} />
        <Stat label="反応あり" n={atk.responded} accent={ATK} />
      </div>

      <div className="mb-3 text-[11px] font-bold tracking-wide" style={{ color: INB }}>📥 受け（インバウンド）</div>
      <div className="mb-7 grid grid-cols-3 gap-4">
        <Stat label="進行中の案件" n={active.length} accent={INB} />
        <Stat label="商談中" n={inMeeting.length} accent={INB} />
        <Stat label="受注" n={won.length} accent={INB} />
      </div>

      <div className="mb-7 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link href="/lists" className="rounded-2xl p-6 text-white shadow-sm transition hover:shadow-md" style={{ background: "linear-gradient(135deg,#3b82f6,#1e40af)" }}>
          <div className="text-lg font-extrabold">⚔ 攻め</div>
          <p className="mt-1 text-sm opacity-85">リスト収集 → 文面 → 送信 → 電話フォロー</p>
          <div className="mt-4 inline-block rounded-lg bg-white/20 px-3 py-1.5 text-sm font-bold">営業リストを見る →</div>
        </Link>
        <Link href="/deals" className="rounded-2xl p-6 text-white shadow-sm transition hover:shadow-md" style={{ background: "linear-gradient(135deg,#10b981,#065f46)" }}>
          <div className="text-lg font-extrabold">📥 受け</div>
          <p className="mt-1 text-sm opacity-85">リード → アポ → 商談 → 受注 → 請求・入金</p>
          <div className="mt-4 inline-block rounded-lg bg-white/20 px-3 py-1.5 text-sm font-bold">案件リストを見る →</div>
        </Link>
      </div>

      <h2 className="mb-3 text-lg font-extrabold">📌 今日やること</h2>
      <div className="card divide-y divide-[var(--border)]">
        {TODOS.map((t) => (
          <Link key={t.id} href="/deals" className="flex items-center gap-3 px-4 py-3 transition hover:bg-blue-50">
            <span className="whitespace-nowrap text-xs font-bold text-[var(--danger)]">{jdate(t.date)}</span>
            <span className="font-medium">{t.company}</span>
            <span className="text-sm text-[var(--muted-fg)]">{t.content}</span>
            <span className="ml-auto text-xs text-[var(--muted-fg)]">{t.phase}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
