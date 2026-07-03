"use client";

import { PageTitle, Card } from "@/components/ui";
import { KPI } from "@/lib/data";
import { yen } from "@/lib/types";

export default function KpiPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageTitle
        lane="inb"
        icon="📊"
        title="行動・KPI"
        sub="送信数・アポ数・受注額まで、日々の動きから自動で集計します。"
      />

      <div data-tour="kpi" className="space-y-4">
        {/* サマリー */}
        <div className="grid gap-3 sm:grid-cols-3">
          <Summary label="今月の受注" value={`${KPI.metrics.find((m) => m.key === "won")?.value}件`} sub={yen(KPI.wonAmount)} tone="inb" />
          <Summary label="送信・架電" value={`${KPI.funnel[0].value}件`} sub="攻めの活動量" tone="atk" />
          <Summary label="反応" value={`${KPI.funnel[1].value}件`} sub="受けに流入" tone="atk" />
        </div>

        {/* 行動量（目標対比） */}
        <Card className="p-5">
          <div className="mb-4 text-sm font-extrabold text-ink">今月の行動量（{KPI.month}）</div>
          <div className="space-y-3.5">
            {KPI.metrics.map((m) => {
              const pct = Math.min(100, Math.round((m.value / m.target) * 100));
              return (
                <div key={m.key}>
                  <div className="mb-1 flex items-center justify-between text-[13px]">
                    <span className="font-bold text-ink">{m.label}</span>
                    <span className="tabular text-muted">
                      <span className="font-extrabold text-ink">{m.value}</span> / {m.target}
                      <span className="ml-1 text-[11px]">({pct}%)</span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-mist">
                    <div
                      className="h-full rounded-full transition-[width] duration-700"
                      style={{ width: `${pct}%`, background: m.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* ファネル */}
        <Card className="p-5">
          <div className="mb-4 text-sm font-extrabold text-ink">営業ファネル（攻め → 受け）</div>
          <div className="flex items-end gap-2">
            {KPI.funnel.map((f, i) => {
              const max = KPI.funnel[0].value;
              const h = Math.max(14, Math.round((f.value / max) * 150));
              return (
                <div key={f.label} className="flex flex-1 flex-col items-center gap-2">
                  <div className="tabular text-sm font-extrabold" style={{ color: f.color }}>
                    {f.value}
                  </div>
                  <div
                    className="w-full rounded-t-lg transition-all"
                    style={{ height: h, background: f.color, opacity: 0.85 }}
                  />
                  <div className="text-center text-[11px] font-bold text-muted">{f.label}</div>
                  {i < KPI.funnel.length - 1 && null}
                </div>
              );
            })}
          </div>
          <div className="mt-3 text-center text-[11px] text-muted">
            送信・架電から成約まで、攻めと受けの数字がひとつながりで見えます。
          </div>
        </Card>
      </div>
    </div>
  );
}

function Summary({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: "atk" | "inb";
}) {
  const color = tone === "atk" ? "text-atk" : "text-inb";
  const bg = tone === "atk" ? "bg-atk-soft" : "bg-inb-soft";
  return (
    <div className={`rounded-2xl ${bg} p-4`}>
      <div className="text-[11px] font-bold text-muted">{label}</div>
      <div className={`mt-1 text-2xl font-extrabold ${color}`}>{value}</div>
      <div className="text-[11px] text-muted">{sub}</div>
    </div>
  );
}
