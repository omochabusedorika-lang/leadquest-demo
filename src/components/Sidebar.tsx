"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { CtaButtons } from "./CtaButtons";

type Item = {
  href: string;
  label: string;
  short: string;
  icon: string;
  match: (p: string) => boolean;
  lane?: "atk" | "inb";
};

const HOME: Item = { href: "/", label: "ホーム", short: "ホーム", icon: "🏠", match: (p) => p === "/" };

// ⚔ 攻め（アウトバウンド）= 青
const ATK: Item[] = [
  { href: "/lists", label: "営業リスト", short: "リスト", icon: "⚔️", match: (p) => p.startsWith("/lists"), lane: "atk" },
  { href: "/companies", label: "企業マスター", short: "企業", icon: "🏢", match: (p) => p.startsWith("/companies"), lane: "atk" },
];

// 📥 受け（インバウンド）= 緑
const INB: Item[] = [
  { href: "/deals", label: "案件リスト", short: "案件", icon: "📋", match: (p) => p.startsWith("/deals"), lane: "inb" },
  { href: "/meetings", label: "打合せ投入", short: "打合せ", icon: "🎙", match: (p) => p.startsWith("/meetings"), lane: "inb" },
  { href: "/documents", label: "見積・請求", short: "書類", icon: "🧾", match: (p) => p.startsWith("/documents"), lane: "inb" },
  { href: "/kpi", label: "行動・KPI", short: "行動", icon: "✍️", match: (p) => p.startsWith("/kpi"), lane: "inb" },
  { href: "/members", label: "メンバー", short: "メンバー", icon: "👥", match: (p) => p.startsWith("/members"), lane: "inb" },
];

const SETTINGS: Item = { href: "/settings", label: "設定", short: "設定", icon: "⚙️", match: (p) => p.startsWith("/settings") };

const BRAND = "linear-gradient(135deg,#2563eb,#4f46e5)";
const ATK_BG = "linear-gradient(135deg,#3b82f6,#2563eb)";
const INB_BG = "linear-gradient(135deg,#10b981,#059669)";

function laneBg(lane?: "atk" | "inb") {
  return lane === "atk" ? ATK_BG : lane === "inb" ? INB_BG : BRAND;
}

const MOBILE: Item[] = [HOME, ATK[0], INB[0], INB[2], SETTINGS];

function NavSpinner() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return (
    <span className="ml-auto h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent opacity-70" />
  );
}

export function Sidebar({ name = "佐藤充泰" }: { name?: string | null }) {
  const pathname = usePathname();
  const initial = name?.[0]?.toUpperCase() ?? "S";

  const NavLink = ({ n }: { n: Item }) => {
    const active = n.match(pathname);
    return (
      <Link
        href={n.href}
        className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-bold transition ${
          active ? "text-white shadow-sm" : "text-[var(--foreground)]/75 hover:bg-[var(--brand-soft)]/60"
        }`}
        style={active ? { background: laneBg(n.lane) } : undefined}
      >
        <span className="text-base">{n.icon}</span>
        {n.label}
        <NavSpinner />
      </Link>
    );
  };

  return (
    <>
      {/* PC：左サイドバー */}
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-60 flex-col overflow-y-auto bg-[var(--surface)]/70 backdrop-blur-sm md:flex">
        <div className="flex items-center gap-3 px-5 py-6">
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
            <img src="/logo-mark.png" alt="LeadQUEST" className="h-9 w-9 object-contain" />
          </div>
          <div className="leading-tight">
            <div className="text-[17px] font-extrabold tracking-tight">LeadQUEST</div>
            <div className="text-[10px] text-[var(--muted-fg)]">攻めて受ける営業システム</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          <NavLink n={HOME} />

          <div className="mx-1 mb-1.5 mt-4 flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-[13px] font-extrabold tracking-wide text-blue-700">
            ⚔ 攻め<span className="text-[11px] font-bold opacity-70">（アウトバウンド）</span>
          </div>
          {ATK.map((n) => <NavLink key={n.href} n={n} />)}

          <div className="mx-1 mb-1.5 mt-5 flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-[13px] font-extrabold tracking-wide text-emerald-700">
            📥 受け<span className="text-[11px] font-bold opacity-70">（インバウンド）</span>
          </div>
          {INB.map((n) => <NavLink key={n.href} n={n} />)}

          <div className="pt-4">
            <NavLink n={SETTINGS} />
          </div>
        </nav>

        {/* デモのCTA（常設・目立たせる） */}
        <div className="mx-3 mt-3 border-t border-[var(--border)] pt-3">
          <div className="mb-2 text-center text-[11px] font-bold text-[var(--muted-fg)]">＼ 気になったら ／</div>
          <CtaButtons variant="sidebar" />
        </div>

        <div className="m-3 flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3 shadow-[var(--shadow-sm)]">
          <span className="avatar text-white" style={{ background: BRAND }}>
            {initial}
          </span>
          <div className="min-w-0 flex-1">
            {name && (
              <div className="truncate text-xs font-bold" title={name}>
                {name}
              </div>
            )}
            <span className="text-[11px] text-[var(--muted-fg)]">ログアウト</span>
          </div>
        </div>
      </aside>

      {/* スマホ：上部ヘッダー */}
      <header className="fixed left-0 right-0 top-0 z-40 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/90 px-4 backdrop-blur md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5">
            <img src="/logo-mark.png" alt="LeadQUEST" className="h-6 w-6 object-contain" />
          </div>
          <span className="font-extrabold">LeadQUEST</span>
        </div>
        {name && <span className="text-xs font-bold">{name}</span>}
      </header>

      {/* スマホ：下部タブバー */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {MOBILE.map((n) => {
          const active = n.match(pathname);
          return (
            <Link
              key={n.href}
              href={n.href}
              className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold"
              style={{ color: active ? (n.lane === "inb" ? "#059669" : "#2563eb") : "var(--muted-fg)" }}
            >
              <span className="text-xl leading-none">{n.icon}</span>
              {n.short}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
