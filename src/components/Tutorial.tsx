"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { useDemo } from "@/store/DemoProvider";
import { cx } from "./ui";
import { CtaButtons } from "./CtaButtons";
import { IconSparkles, IconArrowRight, IconCheckCircle, IconChevronRight } from "./icons";

type Lane = "atk" | "inb" | "brand";
type Visual = "deliver" | "price";
type Effect = "reset" | "send" | "win";

interface TourStep {
  id: string;
  route: string;
  target?: string; // data-tour（無ければ画面中央）
  lane: Lane;
  chip: string;
  title: string;
  body?: string;
  bullets?: string[]; // ベネフィットは箇条書きで目立たせる
  addon?: boolean; // 追加（カスタマイズ）機能の表記
  wide?: boolean; // 大きめカード（価格・締め等）
  effect?: Effect;
  visual?: Visual;
}

/**
 * デモ台本。正本 = 営業ツール/LeadQUEST_デモ台本.md
 * 攻め(収集→文面→送信→反応→アポ)→受け(案件→打合せAI→書類→KPI)→カスタマイズ→締め(CTA)
 */
const STEPS: TourStep[] = [
  {
    id: "intro",
    route: "/",
    lane: "brand",
    wide: true,
    chip: "LeadQUESTとは",
    title: "LeadQUEST — 攻めて受ける営業システム",
    body: "新しい取引先を「見つけてアプローチする（攻め）」ところから、「商談して受注して管理する（受け）」ところまで。営業の全部を、ひとつに。",
    bullets: [
      "面倒な作業は、AIと自動化におまかせ",
      "新規開拓 → 商談 → 受注が、一本につながる",
      "今日は3分で、その全体像をご覧いただきます",
    ],
    effect: "reset",
  },
  // ── 攻め ──
  {
    id: "list-create",
    route: "/lists",
    lane: "atk",
    chip: "STEP 1",
    title: "まず「誰に営業するか」を決める",
    body: "業種とエリアを選ぶだけ。今回は「東京 × 製造業」で、業務改善に困っていそうな会社を狙います。",
    bullets: [
      "名簿を買う必要は、ありません",
      "手で1社ずつ探す必要も、ありません",
      "選ぶだけで、狙う相手リストが完成",
    ],
  },
  {
    id: "collect",
    route: "/lists/l1?tab=collect",
    target: "collected",
    lane: "atk",
    chip: "STEP 2",
    title: "条件に合う企業を、1度の操作で300件 自動取得（待っているだけ！）",
    body: "最新のAIが、Googleマップから最新情報を取得します。",
    bullets: [
      "会社名・電話・住所・問い合わせフォームURLまで自動取得",
      "1社ずつ調べる作業は、ゼロ",
    ],
  },
  {
    id: "company-master",
    route: "/companies",
    target: "company-master",
    lane: "atk",
    chip: "データ基盤",
    title: "集めた企業は「企業マスター」に貯まる",
    bullets: [
      "集めた企業は、御社の「資産」としてずっと残る",
      "同じ会社の重複は、AIが自動で名寄せ",
      "一度集めれば、同じ手間は二度と不要",
    ],
  },
  {
    id: "templates",
    route: "/lists/l1?tab=copy",
    target: "templates",
    lane: "atk",
    chip: "STEP 3",
    title: "刺さる営業文を、AIが自動で作成",
    bullets: [
      "相手に合わせた文面を、AIが2パターン作成",
      "文章が苦手でも、大丈夫",
      "表現を変えて送るから、届きやすい",
    ],
  },
  {
    id: "send-hero",
    route: "/lists/l1?tab=send",
    target: "send-hero",
    lane: "atk",
    chip: "STEP 4",
    title: "1度の操作で、300件を自動送信（待っているだけ！）",
    body: "送信ボタンを押せば、あとは待つだけ。各社のフォームへ、まとめて送ります。",
    bullets: [
      "1社ずつ開いてコピペ、が不要に",
      "自動送信で成功するのは、全体の35%ほど",
      "残りは、次の「手動送信画面」からかんたんに送れます",
    ],
    effect: "send",
  },
  {
    id: "manual-send",
    route: "/lists/l1?tab=send",
    target: "manual-send",
    lane: "atk",
    chip: "STEP 4.5",
    title: "自動で送れなかった先も、かんたん手動送信",
    body: "残りの企業も、この画面からワンタップで送れます。フォームを開いて、作成済みの文面を貼るだけ。",
    bullets: [
      "「フォームを開く」→ 相手サイトが別タブで開く",
      "「文面をコピー」→ その会社用の文面が入る",
      "貼って送るだけ。迷わず・間違えずに送れる",
    ],
  },
  {
    id: "send-mode",
    route: "/lists/l1?tab=send",
    target: "send-mode",
    lane: "atk",
    chip: "安心設計 ①",
    title: "全自動も、1件ずつ確認も、選べる",
    bullets: [
      "いきなり全自動が不安でも、大丈夫",
      "慣れたら、自動の幅を広げるだけ",
    ],
  },
  {
    id: "deliver",
    route: "/lists/l1?tab=send",
    lane: "atk",
    chip: "安心設計 ②",
    title: "御社の名前で、確実に届ける",
    bullets: [
      "なりすまし判定されにくい、正しい送り方",
      "むやみな一斉送信で、ブランドを傷つけない",
    ],
    visual: "deliver",
  },
  {
    id: "phone",
    route: "/lists/l1?tab=phone",
    target: "phone-list",
    lane: "atk",
    chip: "STEP 5",
    title: "送ったら、あとは反応を待つだけ",
    body: "自動送信した相手の反応は、ここに集まります。",
    bullets: [
      "反応が、向こうから返ってくる",
      "気になる先は電話でもフォローできる（任意）",
    ],
  },
  {
    id: "make-appointment",
    route: "/lists/l1?tab=phone",
    target: "make-appointment",
    lane: "inb",
    chip: "🎉 反応 → アポ",
    title: "自動送信への反応が、そのままアポに",
    body: "送ったメールに「話を聞きたい」と反応が返ってきたら、それがアポ。",
    bullets: [
      "営業マンが電話をかけ回らなくても、反応が返る",
      "ボタンひとつで「案件」に変わり、受けへ自動連携",
    ],
    effect: "win",
  },
  {
    id: "price-atk",
    route: "/lists/l1?tab=phone",
    lane: "atk",
    wide: true,
    chip: "ここまでが基本機能",
    title: "これ全部が、月2万円",
    body: "リスト作り・企業集め・文面作成・自動送信・反応の受け取りまで、ここまでが基本機能です。",
    bullets: [
      "新規開拓のすべてが、月20,000円",
      "24時間働く「営業チーム」が手に入る",
      "面倒な手作業から、解放される",
      "人を増やしたい時も、メンバー追加1人＋5,000円",
    ],
    visual: "price",
  },
  // ── 攻め → 受け 橋渡し ──
  {
    id: "bridge",
    route: "/deals",
    lane: "inb",
    chip: "攻め → 受け",
    title: "アポを取った後の管理は、ぜんぶ「受け」で",
    body: "アポが取れたら、ここから先（商談・見積・請求・入金）は「受け」でまとめて管理します。",
    bullets: [
      "商談の進み具合が、一目で分かる",
      "見積・請求・入金まで、ひとつの画面で",
      "「あの件どうなった？」が、なくなる",
    ],
  },
  // ── 受け ──
  {
    id: "phase-stepper",
    route: "/deals",
    target: "phase-stepper",
    lane: "inb",
    chip: "案件リスト",
    title: "アポから成約まで、今どこかが一目で",
    bullets: [
      "リード取得 → 面談 → 提案 → 成約を見える化",
      "案件の取りこぼしを防ぐ",
    ],
  },
  {
    id: "meeting-ai",
    route: "/meetings",
    target: "meeting-ai",
    lane: "inb",
    addon: true,
    chip: "打合せAI",
    title: "商談メモを入れるだけ、あとはAI",
    bullets: [
      "音声・メモを入れるだけで、AIが議事録に整理",
      "要点・決定事項・次アクションまで自動",
    ],
  },
  {
    id: "docs",
    route: "/documents",
    target: "docs",
    lane: "inb",
    addon: true,
    chip: "見積・請求",
    title: "見積・請求・提案を自動作成＆保存",
    bullets: [
      "御社のフォーマットに合わせて、御社の形で作成",
      "商談内容から、書類を自動で作成",
      "企業ごとに保存、探す手間ゼロ（エクセル・手書きから卒業）",
    ],
  },
  {
    id: "kpi",
    route: "/kpi",
    target: "kpi",
    lane: "inb",
    addon: true,
    chip: "行動・KPI",
    title: "数字は、追わなくても勝手に見える",
    bullets: [
      "送信・アポ・受注額を、自動で集計",
      "次に何を増やすべきか、分かる",
    ],
  },
  {
    id: "custom",
    route: "/kpi",
    lane: "inb",
    wide: true,
    chip: "カスタマイズ",
    title: "受けは、御社の独自仕様に合わせて構築します",
    body: "商談の進め方も、見積書・請求書の形も、会社ごとに違います。だから受けは御社専用にカスタマイズして作ります。",
    bullets: [
      "打合せAI議事録",
      "見積・請求・提案書（御社の書式で）",
      "KPI・行動管理",
      "御社のフローに合わせた画面・作り込み",
      "別途お見積もり（20万円〜）",
    ],
  },
  // ── 締め（クロージング） ──
  {
    id: "closing",
    route: "/",
    lane: "brand",
    wide: true,
    chip: "まとめ",
    title: "営業の「面倒」を、今日ここで手放しませんか？",
    body: "リスト集め・文面づくり・送信・追いかけ——これまで人と時間を注いでいた作業を、LeadQUESTがまるごと引き受けます。空いた時間は、売上を決める仕事に。",
    bullets: [
      "新規開拓が「仕組み」になる（人に依存しない）",
      "手作業から解放されて、時間が増える",
      "反応が増えて、売上につながる",
    ],
  },
];

const LANE_COLOR: Record<Lane, string> = { atk: "#2563eb", inb: "#16a34a", brand: "#f97316" };
const LANE_SOFT: Record<Lane, string> = { atk: "#eff6ff", inb: "#f0fdf4", brand: "#fde7d6" };

interface TourCtx {
  active: boolean;
  index: number;
  total: number;
  start: () => void;
  next: () => void;
  prev: () => void;
  stop: () => void;
}

const Ctx = createContext<TourCtx | null>(null);

export function useTour(): TourCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useTour must be used within TourProvider");
  return c;
}

export function TourProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const { resetDemo, sendHero, winHero } = useDemo();

  const start = () => {
    setIndex(0);
    setActive(true);
  };
  const stop = () => setActive(false);
  const next = () => setIndex((i) => Math.min(i + 1, STEPS.length - 1));
  const prev = () => setIndex((i) => Math.max(i - 1, 0));

  useEffect(() => {
    if (!active) return;
    const step = STEPS[index];
    if (step.route && step.route !== pathname) router.push(step.route);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, index]);

  useEffect(() => {
    if (!active) return;
    const step = STEPS[index];
    if (step.effect === "reset") resetDemo();
    if (step.effect === "send") sendHero();
    if (step.effect === "win") winHero();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, index]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      // ボタンにフォーカス中のEnter/Spaceはボタン側が処理するので二重送りを防ぐ
      const onButton = (e.target as HTMLElement | null)?.tagName === "BUTTON";
      if (onButton && (e.key === "Enter" || e.key === " ")) return;
      if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        setIndex((i) => Math.min(i + 1, STEPS.length - 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Escape") {
        setActive(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <Ctx.Provider value={{ active, index, total: STEPS.length, start, next, prev, stop }}>
      {children}
      {active && <TourOverlay index={index} />}
    </Ctx.Provider>
  );
}

export function TourStartButton() {
  const { start, active } = useTour();
  if (active) return null;
  return (
    <button
      onClick={start}
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold text-white shadow-sm transition-opacity hover:opacity-90"
      style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}
      title="デモのガイドツアーを開始します"
    >
      <IconSparkles className="text-[14px]" />
      ガイドツアー
    </button>
  );
}

export function TourStartHero() {
  const { start } = useTour();
  return (
    <button
      onClick={start}
      className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold text-white shadow-md transition-opacity hover:opacity-90"
      style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}
    >
      <IconSparkles className="text-[16px]" />
      ガイドツアーを始める
      <IconArrowRight className="text-[15px]" />
    </button>
  );
}

function TourOverlay({ index }: { index: number }) {
  const { next, prev, stop, start } = useTour();
  const pathname = usePathname();
  const step = STEPS[index];
  const isCenter = !step.target;
  const isClosing = index === STEPS.length - 1;
  const accent = LANE_COLOR[step.lane];
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [locating, setLocating] = useState(false);
  const lastScroll = useRef(-1);

  // ステップが変わった瞬間に、前のスポットライトを消して「探索中」にする（描画前に同期実行）。
  // これで遷移直後にカードが中央で一瞬出てからジャンプする＝前ページのちらつきを防ぐ。
  useLayoutEffect(() => {
    setRect(null);
    setLocating(!!step.target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // ターゲット要素を探して測る（遷移直後は未マウントのことがあるのでリトライ）
  useEffect(() => {
    if (!step.target) return;
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const sel = `[data-tour="${step.target}"]`;
    const tick = () => {
      const el = document.querySelector(sel);
      if (el) {
        setRect(el.getBoundingClientRect());
        setLocating(false);
        if (lastScroll.current !== index) {
          lastScroll.current = index;
          el.scrollIntoView({ block: "center", behavior: "smooth" });
          timer = setTimeout(() => {
            const el2 = document.querySelector(sel);
            if (el2) setRect(el2.getBoundingClientRect());
          }, 360);
        }
        return;
      }
      if (tries++ < 40) timer = setTimeout(tick, 50);
      else setLocating(false); // 見つからなければ中央表示にフォールバック
    };
    tick();
    return () => clearTimeout(timer);
  }, [index, pathname, step.target]);

  useEffect(() => {
    if (!step.target) return;
    const sel = `[data-tour="${step.target}"]`;
    const sync = () => {
      const el = document.querySelector(sel);
      if (el) setRect(el.getBoundingClientRect());
    };
    window.addEventListener("resize", sync);
    window.addEventListener("scroll", sync, true);
    return () => {
      window.removeEventListener("resize", sync);
      window.removeEventListener("scroll", sync, true);
    };
  }, [index, pathname, step.target]);

  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const cardW = isCenter ? (step.wide ? 600 : 520) : 420;
  const pad = 8;

  // カードの縦位置：スポットライトを隠さないよう、対象が上半分なら下寄せ・下半分なら上寄せ。中央ステップは中央。
  // どの画面サイズでも余白内に必ず収まり、はみ出す分はカード内でスクロール（ヘッダーと「次へ」は常に見える）。
  const vAlign: "center" | "flex-start" | "flex-end" = isCenter
    ? "center"
    : rect && rect.top < vh * 0.5
      ? "flex-end"
      : "flex-start";

  return (
    <div className="fixed inset-0 z-[60]">
      {rect && !isCenter ? (
        <div
          className="pointer-events-none fixed rounded-2xl transition-all duration-300"
          style={{
            top: rect.top - pad,
            left: rect.left - pad,
            width: rect.width + pad * 2,
            height: rect.height + pad * 2,
            boxShadow: "0 0 0 9999px rgba(30,20,10,0.6)",
            outline: `3px solid ${accent}`,
          }}
        />
      ) : (
        <div className="fixed inset-0" style={{ background: "rgba(30,20,10,0.6)" }} />
      )}

      {!locating && (
        <div className="pointer-events-none fixed inset-0 flex justify-center p-4" style={{ alignItems: vAlign }}>
          <div
            className="animate-fade-rise pointer-events-auto flex flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
            style={{ width: cardW, maxWidth: "calc(100vw - 2rem)", maxHeight: "calc(100dvh - 2rem)" }}
          >
            {/* ヘッダー（常に表示） */}
            <div className={cx("flex shrink-0 items-center justify-between pt-5", isCenter ? "px-6 md:px-7" : "px-5")}>
              <div className="flex items-center gap-1.5">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold"
                  style={{ background: LANE_SOFT[step.lane], color: accent }}
                >
                  <IconSparkles className="text-[12px]" />
                  {step.chip}
                </span>
                {step.addon && (
                  <span className="rounded-full bg-[var(--brand-soft)] px-2 py-1 text-[10px] font-extrabold text-[var(--brand-ink)]">
                    ＋ カスタマイズ機能
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="tabular text-[11px] font-semibold text-[var(--muted-fg)]">{index + 1} / {STEPS.length}</span>
                <button onClick={stop} className="rounded-md px-1.5 py-0.5 text-xs font-semibold text-[var(--muted-fg)] hover:text-[var(--foreground)]" title="ツアーを終了">✕</button>
              </div>
            </div>

            {/* 本文（足りなければここだけスクロール） */}
            <div className={cx("min-h-0 flex-1 overflow-y-auto pt-3", isCenter ? "px-6 md:px-7" : "px-5")}>
              <h3 className={cx("font-extrabold text-[var(--foreground)]", isCenter ? "text-lg md:text-xl" : "text-base")}>{step.title}</h3>
              {step.body && <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground)]/75">{step.body}</p>}

              {step.bullets && (
                <ul className="mt-3 space-y-1.5 rounded-2xl p-3" style={{ background: LANE_SOFT[step.lane] }}>
                  {step.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] font-bold text-[var(--foreground)]/90">
                      <span className="mt-0.5 shrink-0" style={{ color: accent }}>✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {step.visual === "deliver" && <DeliverVisual />}
              {step.visual === "price" && <PriceVisual />}

              {isClosing && (
                <div className="mt-3 rounded-2xl border-2 p-3 text-center" style={{ borderColor: "rgba(249,115,22,0.35)", background: "var(--brand-soft)" }}>
                  <div className="text-[13px] font-extrabold text-[var(--brand-ink)]">⚖ 攻めだけの利用もOK ／ 攻め＋受け 両方もOK</div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-[var(--foreground)]/75">
                    まずは「攻め（新規開拓）」だけ、月2万円から。受けは必要になったら足せます。
                  </div>
                </div>
              )}
            </div>

            {/* フッター（進捗＋ボタン。常に表示） */}
            <div className={cx("shrink-0 pb-5 pt-3", isCenter ? "px-6 md:px-7" : "px-5")}>
              <div className="mb-3 flex flex-wrap gap-1">
                {STEPS.map((s, i) => (
                  <span key={s.id} className="h-1.5 rounded-full transition-all" style={{ width: i === index ? 20 : 6, background: i <= index ? accent : "#e5ded4", opacity: i < index ? 0.4 : 1 }} />
                ))}
              </div>

              {isClosing ? (
                <>
                  <CtaButtons variant="closing" onRestart={start} />
                  <div className="mt-2 text-center">
                    <button onClick={stop} className="text-xs font-semibold text-[var(--muted-fg)] hover:text-[var(--foreground)]">閉じる</button>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between">
                  <button onClick={stop} className="text-xs font-semibold text-[var(--muted-fg)] hover:text-[var(--foreground)]">スキップ</button>
                  <div className="flex items-center gap-2">
                    <button onClick={prev} disabled={index === 0} className="rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--background)] disabled:opacity-35">戻る</button>
                    <button onClick={next} className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-90" style={{ background: accent }}>
                      次へ
                      <IconArrowRight className="text-[15px]" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===== ビジュアル ===== */

function Node({ label, accent }: { label: string; accent?: boolean }) {
  return (
    <div
      className={cx("flex flex-1 flex-col items-center gap-1 rounded-lg px-1.5 py-2 text-center text-[10px] font-bold leading-tight", accent ? "text-white" : "text-[#2563eb] ring-1 ring-inset ring-[var(--border)] bg-white")}
      style={accent ? { background: "#2563eb" } : undefined}
    >
      <span className="whitespace-pre-line">{label}</span>
    </div>
  );
}

function DeliverVisual() {
  return (
    <div className="mt-3 rounded-xl bg-[#eff6ff] p-3">
      <div className="flex items-stretch justify-between gap-1">
        <Node label={"問い合わせ\nフォーム"} />
        <div className="flex shrink-0 flex-col items-center justify-center px-0.5 text-[#2563eb]"><IconChevronRight /><span className="text-[8px] text-[var(--muted-fg)]">自動入力</span></div>
        <Node label="LeadQUEST" accent />
        <div className="flex shrink-0 flex-col items-center justify-center px-0.5 text-[#2563eb]"><IconChevronRight /><span className="text-[8px] text-[var(--muted-fg)]">御社名義</span></div>
        <Node label={"相手企業へ\n確実に到達"} />
      </div>
    </div>
  );
}

function PriceVisual() {
  return (
    <div className="mt-3">
      <div className="rounded-2xl p-4 text-center text-white shadow-sm" style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
        <div className="text-[11px] font-bold opacity-90">LeadQUEST 基本</div>
        <div className="mt-0.5 text-2xl font-extrabold">月2万円</div>
        <div className="text-[10px] opacity-90">＋メンバー追加 5,000円/人</div>
      </div>

      {/* 導入初期・感謝価格（特別オファー） */}
      <div className="mt-2 rounded-2xl border-2 border-amber-300 bg-amber-50 p-3 text-center">
        <div className="text-[12px] font-extrabold text-amber-700">🎁 2026年9月1日まで｜導入初期・感謝価格</div>
        <div className="mt-0.5 text-[11px] font-bold leading-relaxed text-amber-800/90">
          この期間に導入いただいた会社様は、<b>以降もずっとこの価格</b>。今が一番おトクです。
        </div>
      </div>

      <p className="mt-2 text-center text-[12px] font-bold text-[var(--foreground)]/70">
        営業担当を一人増やす前に、「営業が回る仕組み」を一つ。
      </p>
    </div>
  );
}
