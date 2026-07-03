export default function SettingsPage() {
  const rows = [
    { k: "会社名", v: "合同会社サンボックス" },
    { k: "送信元メール", v: "sato@sunbox.example.jp" },
    { k: "電話番号", v: "03-0000-0000" },
    { k: "月間目標（送信）", v: "200件" },
    { k: "月間目標（アポ）", v: "10件" },
  ];
  return (
    <div className="p-6 md:p-8">
      <h1 className="text-2xl font-extrabold tracking-tight">⚙️ 設定</h1>
      <p className="mt-0.5 mb-5 text-sm text-[var(--muted-fg)]">送信元情報・目標などの基本設定。</p>
      <div className="card max-w-xl divide-y divide-[var(--border)]">
        {rows.map((r) => (
          <div key={r.k} className="flex items-center justify-between px-4 py-3">
            <span className="text-sm text-[var(--muted-fg)]">{r.k}</span>
            <span className="text-sm font-bold">{r.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
