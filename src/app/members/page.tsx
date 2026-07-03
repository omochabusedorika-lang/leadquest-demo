const MEMBERS = [
  { name: "佐藤 充泰", role: "管理者", email: "sato@example.jp" },
  { name: "高野 めぐみ", role: "メンバー（代理店）", email: "takano@example.jp" },
];

export default function MembersPage() {
  return (
    <div className="p-6 md:p-8">
      <h1 className="text-2xl font-extrabold tracking-tight">👥 メンバー</h1>
      <p className="mt-0.5 mb-5 text-sm text-[var(--muted-fg)]">アカウントを共有するメンバー。1人＋5,000円/月で追加できます。</p>
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
          <div className="text-sm font-bold">メンバー {MEMBERS.length}名</div>
          <span className="rounded-full px-4 py-2 text-xs font-bold text-white" style={{ background: "linear-gradient(135deg,#fb923c,#f97316)" }}>＋ メンバーを追加</span>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {MEMBERS.map((m) => (
            <div key={m.email} className="flex items-center gap-3 px-4 py-3">
              <span className="avatar text-white" style={{ background: "linear-gradient(135deg,#fb923c,#f97316)" }}>{m.name[0]}</span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold">{m.name}</div>
                <div className="text-[11px] text-[var(--muted-fg)]">{m.email}</div>
              </div>
              <span className="chip bg-[var(--brand-soft)] text-[var(--brand-ink)]">{m.role}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
