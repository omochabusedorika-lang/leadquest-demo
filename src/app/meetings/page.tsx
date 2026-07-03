"use client";

import { PageTitle, Card, CompanyNo } from "@/components/ui";
import { MEETING, COMPANY_BY_ID } from "@/lib/data";

export default function MeetingsPage() {
  const c = COMPANY_BY_ID[MEETING.companyId];

  return (
    <div className="mx-auto max-w-5xl">
      <PageTitle
        lane="inb"
        icon="🎙"
        title="打合せ投入"
        sub="商談の音声やメモを入れるだけ。AIが議事録に整理し、次にやることまで提案します。"
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-inb-soft px-4 py-3">
        <div className="flex items-center gap-2 text-sm">
          <CompanyNo n={c.no} />
          <span className="font-bold text-ink">{c.name}</span>
          <span className="text-muted">・{MEETING.date} 初回商談</span>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-xl bg-inb px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-inb-600">
          ✨ AIで議事録に整理
        </button>
      </div>

      <div data-tour="meeting-ai" className="grid gap-4 lg:grid-cols-2">
        {/* 入力：文字起こし/メモ */}
        <Card className="p-4">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-muted">
            🎙 入力（音声の文字起こし・メモを貼り付け）
          </div>
          <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap rounded-xl bg-mist p-3 font-sans text-[13px] leading-relaxed text-ink/80">
            {MEETING.transcript}
          </pre>
        </Card>

        {/* 出力：AI整理 */}
        <Card className="p-4">
          <div className="mb-3 flex items-center gap-1.5 text-xs font-extrabold text-inb">
            ✨ AIが整理した議事録
          </div>
          <Block title="要点" color="#0891b2" items={MEETING.summary} />
          <Block title="決まったこと" color="#7c3aed" items={MEETING.decisions} />
          <Block title="次にやること" color="#16a34a" items={MEETING.nextActions} highlight />
        </Card>
      </div>
    </div>
  );
}

function Block({
  title,
  color,
  items,
  highlight,
}: {
  title: string;
  color: string;
  items: string[];
  highlight?: boolean;
}) {
  return (
    <div className="mb-3 last:mb-0">
      <div className="mb-1 text-[12px] font-extrabold" style={{ color }}>
        {title}
      </div>
      <ul className="space-y-1">
        {items.map((t, i) => (
          <li
            key={i}
            className={`flex gap-2 rounded-lg px-2.5 py-1.5 text-[13px] leading-relaxed ${
              highlight ? "bg-inb-soft text-ink" : "text-ink/80"
            }`}
          >
            <span style={{ color }}>{highlight ? "☑" : "・"}</span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
