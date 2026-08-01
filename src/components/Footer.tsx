export function Footer() {
  return (
    <footer className="mt-8 border-t border-[var(--border)] bg-[var(--surface)]/60 px-6 py-7 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-black/5"><img src="/logo-mark.png" alt="LeadQUEST" className="h-6 w-6 object-contain" /></span>
              <span className="font-extrabold">LeadQUEST</span>
              <span className="text-[11px] text-[var(--muted-fg)]">攻めて受ける営業システム</span>
            </div>
            <div className="mt-3 text-[12px] leading-relaxed text-[var(--muted-fg)]">
              <div className="font-bold text-[var(--foreground)]">運営会社：合同会社サンボックス</div>
              <div>〒270-2253 千葉県松戸市日暮1-2-6 勝どきビル401</div>
              <div>責任者：佐藤 充泰　／　設立：2024年9月</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[12px] font-bold">
            <a href="https://work-shien.com/" target="_blank" rel="noopener noreferrer" className="text-[var(--brand-ink)] hover:underline">運営会社サイト</a>
            <a href="https://work-shien.com/aboutus/" target="_blank" rel="noopener noreferrer" className="text-[var(--brand-ink)] hover:underline">会社概要</a>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-1 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-fg)] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 合同会社サンボックス</span>
          <span>※ 本ページはLeadQUESTのデモです。掲載の企業・数値はすべてサンプルです。</span>
        </div>
      </div>
    </footer>
  );
}
