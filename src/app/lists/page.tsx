import Link from "next/link";
import { LIST_FUNNELS } from "@/lib/data";

const ATK = "#2563eb";

function Step({ n, label, done = true }: { n: string | number; label: string; done?: boolean }) {
  return (
    <div className="relative flex-1 text-center">
      <div className="text-[22px] font-extrabold leading-none" style={{ color: done ? "#111827" : "#cbd5e1" }}>{n}</div>
      <div className="mt-1.5 text-[11px] text-[var(--muted-fg)]">{label}</div>
      <div className="mx-auto mt-2 h-2.5 w-2.5 rounded-full border-[3px]" style={{ background: done ? ATK : "#d1d5db", borderColor: done ? "#dbeafe" : "#eceef1" }} />
    </div>
  );
}

export default function ListsPage() {
  const lists = LIST_FUNNELS;

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold tracking-tight">
          ⚔ 営業リスト <span className="text-base font-bold text-[var(--muted-fg)]">{lists.length}件</span>
        </h1>
        <span className="rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-sm" style={{ background: `linear-gradient(135deg,#3b82f6,${ATK})` }}>
          ＋ 新規営業リスト
        </span>
      </div>

      <div className="space-y-4">
        {lists.map((l, idx) => {
          const pct = l.collected > 0 ? Math.min(100, Math.round((l.sent / l.collected) * 100)) : 0;
          const chip =
            l.called > 0 ? { t: "電話フォロー中", c: "#d97706", bg: "#fff7ed" }
            : l.sent > 0 ? { t: "送信中", c: ATK, bg: "#eff6ff" }
            : l.collected > 0 ? { t: "収集済・送信待ち", c: "#6b7280", bg: "#f3f4f6" }
            : { t: "未収集", c: "#6b7280", bg: "#f3f4f6" };
          return (
            <div key={l.id} className="card p-5" data-tour={idx === 0 ? "list-create" : undefined}>
              <div className="mb-4 flex items-center gap-3">
                <Link href={`/lists/${l.id}`} className="text-[16px] font-extrabold hover:underline">{l.name}</Link>
                <span className="rounded-lg px-2 py-0.5 text-[11px] font-bold" style={{ color: chip.c, background: chip.bg }}>{chip.t}</span>
                <div className="ml-auto flex items-center gap-3">
                  <span className="text-xs text-[var(--muted-fg)]">
                    送信 <b className="text-[var(--foreground)]">{l.sent}/{l.collected}社</b>　反応 <b className="text-[var(--foreground)]">{l.responded}</b>
                  </span>
                  <span className="rounded-lg border border-[var(--border)] px-2.5 py-1 text-xs font-bold text-[var(--muted-fg)]">編集</span>
                  <span className="rounded-lg border border-[var(--border)] px-2.5 py-1 text-xs font-bold text-[var(--muted-fg)]">削除</span>
                </div>
              </div>

              <Link href={`/lists/${l.id}`} className="block transition hover:opacity-90">
                <div className="flex items-start px-1">
                  <Step n={l.collected} label="収集" done={l.collected > 0} />
                  <Step n={`✓${l.templates}`} label="文面" done={l.templates > 0} />
                  <Step n={l.sent} label="送信" done={l.sent > 0} />
                  <Step n={l.called} label="電話" done={l.called > 0} />
                  <Step n={l.responded} label="反応" done={l.responded > 0} />
                </div>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: `linear-gradient(90deg,#3b82f6,${ATK})` }} />
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
