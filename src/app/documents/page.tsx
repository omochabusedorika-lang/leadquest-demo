"use client";

import { useState } from "react";
import { PageTitle, Card, CompanyNo, cx } from "@/components/ui";
import { DOCS, COMPANY_BY_ID } from "@/lib/data";
import { yen } from "@/lib/types";

export default function DocumentsPage() {
  const [selected, setSelected] = useState(DOCS[0].id);
  const doc = DOCS.find((d) => d.id === selected) ?? DOCS[0];
  const c = COMPANY_BY_ID[doc.companyId];

  const subtotal = doc.items.reduce((s, it) => s + it.qty * it.unit, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  return (
    <div className="mx-auto max-w-5xl">
      <PageTitle
        lane="inb"
        icon="🧾"
        title="見積・請求"
        sub="御社のフォーマットに合わせて、御社の形で。商談内容から見積書・提案書・請求書を自動作成し、企業ごとに保存します。"
      />

      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        {/* 書類リスト */}
        <div className="space-y-3">
          <button className="w-full rounded-xl bg-inb px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-inb-600">
            ＋ 新規作成（AIが下書き）
          </button>
          <Card data-tour="docs" className="overflow-hidden">
            <div className="border-b border-line px-4 py-2.5 text-xs font-extrabold text-muted">
              保存済みの書類
            </div>
            <div className="divide-y divide-line/70">
              {DOCS.map((d) => {
                const dc = COMPANY_BY_ID[d.companyId];
                const active = d.id === selected;
                return (
                  <button
                    key={d.id}
                    onClick={() => setSelected(d.id)}
                    className={cx(
                      "flex w-full items-center gap-2 px-4 py-3 text-left",
                      active ? "bg-inb-soft" : "hover:bg-mist/60"
                    )}
                  >
                    <span
                      className={cx(
                        "rounded-md px-2 py-0.5 text-[10px] font-bold text-white",
                        d.kind === "見積書" ? "bg-violet-500" : "bg-emerald-600"
                      )}
                    >
                      {d.kind}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] font-bold text-ink">{dc.name}</div>
                      <div className="truncate text-[11px] text-muted">
                        {d.no}・{d.date}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        {/* 書類プレビュー */}
        <Card className="p-6 md:p-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-2xl font-extrabold tracking-wide text-ink">{doc.kind}</div>
              <div className="mt-1 text-[12px] text-muted">No. {doc.no}／発行日 {doc.date}</div>
            </div>
            <div className="text-right text-[12px] text-muted">
              <div className="font-bold text-ink">合同会社サンボックス</div>
              <div>東京都 / 佐藤 充泰</div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 border-b-2 border-ink/80 pb-2">
            <CompanyNo n={c.no} />
            <span className="text-lg font-bold text-ink">{c.name} 御中</span>
          </div>

          <div className="mt-4 rounded-xl bg-mist p-4 text-center">
            <div className="text-[12px] font-bold text-muted">
              {doc.kind === "見積書" ? "御見積金額" : "御請求金額"}（税込）
            </div>
            <div className="mt-1 text-3xl font-extrabold text-inb tabular">{yen(total)}</div>
          </div>

          <table className="mt-4 w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-[11px] font-bold text-muted">
                <th className="py-2">品目</th>
                <th className="py-2 text-right">数量</th>
                <th className="py-2 text-right">単価</th>
                <th className="py-2 text-right">金額</th>
              </tr>
            </thead>
            <tbody>
              {doc.items.map((it, i) => (
                <tr key={i} className="border-b border-line/70">
                  <td className="py-2.5 font-bold text-ink">{it.name}</td>
                  <td className="py-2.5 text-right tabular text-muted">{it.qty}</td>
                  <td className="py-2.5 text-right tabular text-muted">{yen(it.unit)}</td>
                  <td className="py-2.5 text-right tabular font-bold text-ink">
                    {yen(it.qty * it.unit)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-3 ml-auto w-full max-w-[240px] space-y-1 text-sm">
            <Row label="小計" value={yen(subtotal)} />
            <Row label="消費税(10%)" value={yen(tax)} />
            <div className="flex justify-between border-t border-ink/70 pt-1.5 text-base font-extrabold text-ink">
              <span>合計</span>
              <span className="tabular">{yen(total)}</span>
            </div>
          </div>

          <div className="mt-5 flex gap-2">
            <button className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-inb ring-1 ring-inset ring-line hover:bg-mist">
              ✏️ 編集
            </button>
            <button className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-inb ring-1 ring-inset ring-line hover:bg-mist">
              📄 PDF出力
            </button>
            <button className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-inb ring-1 ring-inset ring-line hover:bg-mist">
              📧 メール送付
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-muted">
      <span>{label}</span>
      <span className="tabular text-ink">{value}</span>
    </div>
  );
}
