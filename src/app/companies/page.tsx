import { COMPANIES } from "@/lib/data";

const inp = "w-full rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 text-sm outline-none";

export default function CompaniesPage() {
  const total = COMPANIES.length;

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-extrabold tracking-tight">🏢 企業マスター</h1>
      <p className="mt-0.5 mb-4 text-sm text-[var(--muted-fg)]">
        攻めで集めた企業データベース（全 {total} 社）。手入力でも追加でき、一度集めた会社は資産として残ります。
      </p>

      {/* URL補完サマリー */}
      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="card p-3">
          <p className="mb-1 text-xs text-[var(--muted-fg)]">マスタ企業数</p>
          <p className="text-xl font-bold">{total}</p>
        </div>
        <div className="card flex flex-col gap-1 p-3">
          <p className="text-xs font-bold text-purple-600">URL補完待ち</p>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xl font-bold text-purple-600">0</p>
            <span className="rounded-lg bg-purple-600 px-2.5 py-1 text-xs font-bold text-white">実行</span>
          </div>
        </div>
        <div className="card p-3">
          <p className="mb-1 text-xs text-green-700">公式URL確定</p>
          <p className="text-xl font-bold text-green-700">{total}</p>
        </div>
        <div className="card p-3">
          <p className="mb-1 text-xs text-[var(--muted-fg)]">公式以外</p>
          <p className="text-xl font-bold text-gray-500">0</p>
        </div>
      </div>

      {/* 手入力で追加 */}
      <details className="card mb-5 p-4">
        <summary className="cursor-pointer list-none font-bold text-[var(--brand-ink)]">
          ＋ 企業を手入力で追加（社名だけでもOK）
        </summary>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block sm:col-span-2"><span className="mb-1 block text-xs text-[var(--muted-fg)]">会社名 <span style={{ color: "var(--danger)" }}>*</span></span><input className={inp} /></label>
          <label className="block"><span className="mb-1 block text-xs text-[var(--muted-fg)]">電話</span><input className={inp} /></label>
          <label className="block"><span className="mb-1 block text-xs text-[var(--muted-fg)]">業種</span><input className={inp} /></label>
          <label className="block"><span className="mb-1 block text-xs text-[var(--muted-fg)]">お問い合わせURL</span><input className={inp} /></label>
          <label className="block"><span className="mb-1 block text-xs text-[var(--muted-fg)]">代表者名</span><input className={inp} /></label>
          <div className="sm:col-span-2"><span className="rounded-full px-5 py-2 text-sm font-bold text-white shadow-sm" style={{ background: "linear-gradient(135deg,#fb923c,#f97316)" }}>この企業を追加</span></div>
        </div>
      </details>

      {/* 検索 */}
      <div className="mb-4 flex gap-2">
        <input placeholder="会社名で検索" className="w-60 rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm outline-none" />
        <span className="rounded-xl border border-[var(--border)] bg-white px-5 py-2.5 text-sm font-bold">検索</span>
      </div>

      <div className="card overflow-x-auto" data-tour="company-master">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] text-left text-xs text-[var(--muted-fg)]">
              <th className="px-4 py-3">企業NO</th>
              <th className="px-4 py-3">会社名</th>
              <th className="px-4 py-3">電話</th>
              <th className="px-4 py-3">所在地</th>
              <th className="px-4 py-3">業種</th>
              <th className="px-4 py-3">流入</th>
            </tr>
          </thead>
          <tbody>
            {COMPANIES.map((c) => (
              <tr key={c.id} className="border-b border-[var(--border)]/60 transition hover:bg-blue-50">
                <td className="px-4 py-2.5"><span className="rounded-md bg-[#eff6ff] px-1.5 py-0.5 text-[11px] font-bold text-blue-600 tabular">#{c.no}</span></td>
                <td className="px-4 py-2.5 font-bold text-[var(--brand-ink)]">{c.name}</td>
                <td className="px-4 py-2.5 whitespace-nowrap font-bold text-[var(--brand-ink)]">{c.phone}</td>
                <td className="px-4 py-2.5 text-[var(--muted-fg)]">{c.address}</td>
                <td className="px-4 py-2.5 text-[var(--muted-fg)]">{c.industry}</td>
                <td className="px-4 py-2.5"><span className="chip bg-[var(--c-sky-soft)] text-[var(--c-sky)]">攻め</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
