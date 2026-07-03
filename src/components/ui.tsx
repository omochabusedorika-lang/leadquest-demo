import type { ReactNode, HTMLAttributes } from "react";

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** 角丸カード（data-*・onClick 等の追加属性は透過） */
export function Card({
  children,
  className,
  as: As = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
} & HTMLAttributes<HTMLElement>) {
  return (
    <As
      className={cx(
        "rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(15,39,66,0.04)]",
        className
      )}
      {...rest}
    >
      {children}
    </As>
  );
}

/** 小見出しラベル */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "text-[11px] font-bold tracking-[0.14em] text-muted",
        className
      )}
    >
      {children}
    </div>
  );
}

/** 「デモ」チップ */
export function DemoChip({ className }: { className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold tracking-wide text-amber-700",
        className
      )}
    >
      DEMO
    </span>
  );
}

/** 企業NO（青チップ） */
export function CompanyNo({ n }: { n: number }) {
  return (
    <span className="inline-flex min-w-[2rem] items-center justify-center rounded-md bg-atk-soft px-1.5 py-0.5 text-[11px] font-bold tabular text-atk">
      #{n}
    </span>
  );
}

/** 案件番号（オレンジチップ） */
export function DealNo({ n }: { n: number }) {
  return (
    <span className="inline-flex min-w-[2rem] items-center justify-center rounded-md bg-orange-50 px-1.5 py-0.5 text-[11px] font-bold tabular text-orange-600">
      #{n}
    </span>
  );
}

/** ボタン */
export function Button({
  children,
  variant = "primary",
  lane = "brand",
  className,
  ...rest
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  lane?: "brand" | "atk" | "inb";
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const solid =
    lane === "atk"
      ? "bg-atk hover:bg-atk-600"
      : lane === "inb"
        ? "bg-inb hover:bg-inb-600"
        : "bg-brand hover:bg-brand-600";
  const styles = {
    primary: `${solid} text-white shadow-sm disabled:opacity-40`,
    secondary:
      "bg-white text-ink ring-1 ring-inset ring-line hover:bg-mist disabled:opacity-40",
    ghost: "text-ink hover:bg-mist disabled:opacity-40",
  }[variant];
  return (
    <button
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors disabled:cursor-not-allowed",
        styles,
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/** ページ見出し */
export function PageTitle({
  lane,
  icon,
  title,
  sub,
}: {
  lane: "atk" | "inb";
  icon: string;
  title: string;
  sub?: string;
}) {
  const color = lane === "atk" ? "text-atk" : "text-inb";
  const chip =
    lane === "atk"
      ? "bg-atk-soft text-atk"
      : "bg-inb-soft text-inb";
  const laneLabel = lane === "atk" ? "⚔ 攻め" : "📥 受け";
  return (
    <div className="mb-5">
      <span
        className={cx(
          "mb-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold",
          chip
        )}
      >
        {laneLabel}
      </span>
      <h1 className={cx("flex items-center gap-2 text-2xl font-extrabold", color)}>
        <span>{icon}</span>
        {title}
      </h1>
      {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
    </div>
  );
}
