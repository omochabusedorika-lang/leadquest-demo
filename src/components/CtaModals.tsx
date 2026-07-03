"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useCta } from "@/store/CtaProvider";

// ★ TIMEREXの予約カレンダーURL（相談モーダルに埋め込み）
const TIMEREX_URL = "https://timerex.net/s/omochabusedorika_9447/7f644629";

// ★ 申し込みフォームの送信先。GAS(Google Apps Script)のウェブアプリURLを入れると、
//    送信内容がスプレッドシートに溜まります（空なら送信せず完了画面だけ表示）。
const SIGNUP_GAS_URL = "https://script.google.com/macros/s/AKfycbzj5LxKFXIwOIAtpA3_OIy0cD_U9v7AZkUAPmzcU39YCFCU0tIYjVBPsNUroSXQxYW1/exec";

export function CtaModals() {
  const { open, setOpen } = useCta();
  const close = () => setOpen(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  return (
    <Shell onClose={close} wide={open === "faq"}>
      {open === "signup" && <SignupForm />}
      {open === "consult" && <Consult />}
      {open === "faq" && <Faq />}
    </Shell>
  );
}

function Shell({ children, onClose, wide }: { children: ReactNode; onClose: () => void; wide?: boolean }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-4 md:p-8">
      <div className="fixed inset-0" style={{ background: "rgba(30,20,10,0.55)" }} onClick={onClose} />
      <div
        className="relative my-auto w-full rounded-3xl bg-[var(--surface)] shadow-2xl"
        style={{ maxWidth: wide ? 640 : 560 }}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--background)] text-[var(--muted-fg)] hover:text-[var(--foreground)]"
          aria-label="閉じる"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

/* ── 今すぐ使う：申し込みフォーム ── */
function SignupForm() {
  const [done, setDone] = useState(false);

  const steps = [
    { n: 1, t: "この画面で仮申し込み", d: "かんたん入力" },
    { n: 2, t: "担当者より返信メール", d: "正式申し込み・お支払いをご案内" },
    { n: 3, t: "最短3営業日でご利用開始", d: "一定ボリュームまで無料" },
  ];

  if (done) {
    return (
      <div className="p-8 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full text-2xl text-white" style={{ background: "linear-gradient(135deg,#fb923c,#f97316)" }}>✓</div>
        <h2 className="text-xl font-extrabold">お申し込みを受け付けました</h2>
        <p className="mt-2 text-sm text-[var(--muted-fg)]">
          担当者より返信メールで、正式なお申し込みとお支払い方法をご案内します。<br />最短3営業日でご利用開始いただけます（一定ボリュームまで無料）。
        </p>
        <p className="mt-4 text-[11px] text-[var(--muted-fg)]">※ これはデモです。実際の送信は行われません。</p>
      </div>
    );
  }

  const inp = "w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--brand)]";

  return (
    <div className="p-6 md:p-8">
      <h2 className="text-xl font-extrabold">🚀 LeadQUEST を今すぐ使う</h2>
      <p className="mt-1 text-sm text-[var(--muted-fg)]">下記フォームにご記入ください。お申し込み後の流れはこちらです。</p>

      {/* 今後の流れ */}
      <div className="mt-4 flex items-stretch gap-2">
        {steps.map((s, i) => (
          <div key={s.n} className="flex flex-1 items-stretch">
            <div className="flex-1 rounded-xl bg-[var(--brand-soft)] p-3 text-center">
              <div className="mx-auto mb-1 flex h-6 w-6 items-center justify-center rounded-full text-xs font-extrabold text-white" style={{ background: "#f97316" }}>{s.n}</div>
              <div className="text-[12px] font-extrabold leading-tight text-[var(--brand-ink)]">{s.t}</div>
              <div className="mt-0.5 text-[10px] text-[var(--muted-fg)]">{s.d}</div>
            </div>
            {i < steps.length - 1 && <div className="flex items-center px-0.5 text-[var(--brand)]">›</div>}
          </div>
        ))}
      </div>

      <form
        className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (SIGNUP_GAS_URL) {
            const fd = new FormData(e.currentTarget);
            const payload: Record<string, string> = { source: "leadquest" };
            fd.forEach((v, k) => { payload[k] = String(v); });
            fetch(SIGNUP_GAS_URL, { method: "POST", mode: "no-cors", body: JSON.stringify(payload) }).catch(() => {});
          }
          setDone(true);
        }}
      >
        <label className="block sm:col-span-2"><span className="mb-1 block text-xs font-bold text-[var(--muted-fg)]">会社名 <span className="text-[var(--danger)]">*</span></span><input name="company" required className={inp} placeholder="株式会社サンプル" /></label>
        <label className="block"><span className="mb-1 block text-xs font-bold text-[var(--muted-fg)]">お名前 <span className="text-[var(--danger)]">*</span></span><input name="name" required className={inp} placeholder="山田 太郎" /></label>
        <label className="block"><span className="mb-1 block text-xs font-bold text-[var(--muted-fg)]">メールアドレス <span className="text-[var(--danger)]">*</span></span><input name="email" required type="email" className={inp} placeholder="you@example.jp" /></label>
        <label className="block"><span className="mb-1 block text-xs font-bold text-[var(--muted-fg)]">電話番号</span><input name="tel" className={inp} placeholder="03-0000-0000" /></label>
        <label className="block"><span className="mb-1 block text-xs font-bold text-[var(--muted-fg)]">会社URL</span><input name="url" className={inp} placeholder="https://example.jp" /></label>
        <label className="block"><span className="mb-1 block text-xs font-bold text-[var(--muted-fg)]">従業員数</span>
          <select name="size" className={inp} defaultValue="">
            <option value="" disabled>選択してください</option>
            <option>1〜5名</option><option>6〜20名</option><option>21〜50名</option><option>51〜100名</option><option>100名以上</option>
          </select>
        </label>
        <label className="block"><span className="mb-1 block text-xs font-bold text-[var(--muted-fg)]">興味のある機能</span>
          <select name="interest" className={inp} defaultValue="">
            <option value="" disabled>選択してください</option>
            <option>攻め（新規開拓）</option><option>受け（見積・請求・管理）</option><option>両方</option>
          </select>
        </label>
        <label className="block sm:col-span-2"><span className="mb-1 block text-xs font-bold text-[var(--muted-fg)]">今、新規開拓で一番困っていること（任意）</span><textarea name="message" rows={2} className={inp} placeholder="例：営業する時間がない／何から手をつければいいか分からない" /></label>
        <button type="submit" className="mt-1 rounded-xl px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:opacity-90 sm:col-span-2" style={{ background: "linear-gradient(135deg,#fb923c,#f97316)" }}>
          この内容で仮申し込みする
        </button>
        <p className="text-center text-[11px] text-[var(--muted-fg)] sm:col-span-2">※ まずは仮申し込みです。担当者より返信メールで、正式なお手続き（お支払い方法など）をご案内します。</p>
      </form>
    </div>
  );
}

/* ── 相談したい：TIMEREXで予約 ── */
function Consult() {
  const steps = [
    { icon: "📅", t: "日時を選ぶ", d: "空いている枠をクリック" },
    { icon: "✏️", t: "お名前を入力", d: "30秒で完了" },
    { icon: "💬", t: "オンラインで相談", d: "30分・無料" },
  ];
  return (
    <div className="p-6 md:p-8 text-center">
      <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl" style={{ background: "var(--brand-soft)" }}>📅</div>
      <h2 className="text-xl font-extrabold">💬 無料オンライン相談を予約</h2>
      <p className="mt-2 text-sm text-[var(--muted-fg)]">
        「うちの場合どう使える？」を、担当者が具体的にご案内します。<br />
        （30分・無料・オンライン）
      </p>

      <div className="mt-5 flex items-stretch gap-2">
        {steps.map((s, i) => (
          <div key={s.t} className="flex flex-1 items-stretch">
            <div className="flex-1 rounded-xl bg-[var(--background)] p-3">
              <div className="text-2xl">{s.icon}</div>
              <div className="mt-1 text-[12px] font-extrabold leading-tight">{s.t}</div>
              <div className="mt-0.5 text-[10px] text-[var(--muted-fg)]">{s.d}</div>
            </div>
            {i < steps.length - 1 && <div className="flex items-center px-0.5 text-[var(--brand)]">›</div>}
          </div>
        ))}
      </div>

      <a
        href={TIMEREX_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 text-base font-extrabold text-white shadow-sm transition hover:opacity-90"
        style={{ background: "linear-gradient(135deg,#fb923c,#f97316)" }}
      >
        📅 予約カレンダーを開く
      </a>
      <p className="mt-2 text-[11px] text-[var(--muted-fg)]">別ウィンドウで予約ページ（TIMEREX）が開きます</p>
    </div>
  );
}

/* ── よくある質問：アコーディオン ── */
const FAQS: { q: string; a: string }[] = [
  { q: "どんな会社が使えますか？", a: "新規開拓をしたい中小企業なら、業種を問わずご利用いただけます。製造・建設・物流・士業・サービス業など幅広く導入されています。" },
  { q: "パソコンが苦手でも使えますか？", a: "はい。ボタン中心の簡単操作で、リスト作成から送信までクリックだけ。営業文面もAIが自動で作るので、文章づくりも不要です。" },
  { q: "迷惑メール扱いされませんか？", a: "むやみな一斉送信はしません。御社名義で、なりすまし判定されにくい正しい方法で届けます。1件ずつ確認してから送るモードも選べます。" },
  { q: "送った分は、すべて自動で届きますか？", a: "問い合わせフォームは会社ごとに作りが違うため、完全自動で送れるのは全体の35%ほどです。残りは、対象のフォームを開いて、作成済みの文面をワンタップでコピー→貼り付けるだけの「かんたん手動送信」に回ります。つまり『300件送信＝300件が自動で完了』ではありませんが、手作業の手間は最小限になるよう設計しています。" },
  { q: "料金はいくらですか？", a: "基本は月額20,000円（1アカウント）で、攻め（新規開拓）の機能がすべて使えます。メンバー追加は1人あたり＋5,000円。受け側のカスタマイズ（見積・請求・KPI等）は別途お見積もり（20万円〜）です。※2026年9月1日までにご導入の会社様は、以降もこの価格でご利用いただけます。" },
  { q: "契約期間の縛りはありますか？", a: "長期契約の縛りはありません。まずは小さく始めて、反応を見てから続けるか判断いただけます。" },
  { q: "送った後のフォローはどうなりますか？", a: "反応があった相手は自動で「案件」になり、商談・受注までひとつの画面で管理できます。追いかけ営業に走り回る必要がありません。" },
  { q: "見積書や請求書も作れますか？", a: "はい（受け／カスタマイズ機能）。御社の書式に合わせて専用に構築します。打合せのAI議事録やKPI管理も同様に個別対応します。" },
  { q: "導入までどのくらいかかりますか？", a: "お申し込みから最短3営業日でご利用開始いただけます。一定ボリュームまでは無料でお試しできます。" },
  { q: "データは安全ですか？", a: "暗号化されたクラウドに保管し、御社専用の領域に分離します。毎日自動でバックアップも取得しています。" },
  { q: "他の営業ツールとの違いは？", a: "「集める→送る→反応→商談→受注」までが一気通貫。攻め（新規開拓）と受け（受注・請求管理）が途切れず一本につながるのが特長です。" },
];

function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className="p-6 md:p-8">
      <h2 className="text-xl font-extrabold">❓ よくある質問</h2>
      <p className="mt-1 text-sm text-[var(--muted-fg)]">質問をクリックすると答えが開きます。</p>
      <div className="mt-4 divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)]">
        {FAQS.map((f, i) => {
          const on = openIdx === i;
          return (
            <div key={i}>
              <button
                onClick={() => setOpenIdx(on ? null : i)}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-[var(--background)]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white" style={{ background: "#f97316" }}>Q</span>
                <span className="flex-1 text-sm font-bold">{f.q}</span>
                <span className="text-[var(--muted-fg)] transition" style={{ transform: on ? "rotate(180deg)" : undefined }}>▾</span>
              </button>
              {on && (
                <div className="flex gap-3 bg-[var(--background)] px-4 pb-4 pt-1">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white" style={{ background: "#16a34a" }}>A</span>
                  <p className="flex-1 text-[13px] leading-relaxed text-[var(--foreground)]/85">{f.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
