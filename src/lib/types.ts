// LeadQUEST デモ — データ型（すべてモック）

// 接触レベル（詳細取得の結果、どの手段で連絡できるか）
export type Approach = "mail" | "form" | "phone" | "research";

export const APPROACH_META: Record<
  Approach,
  { label: string; short: string; color: string; bg: string; stars: string }
> = {
  mail: { label: "メール可", short: "✉ メール", color: "#16a34a", bg: "#f0fdf4", stars: "★★★" },
  form: { label: "フォーム可", short: "▦ フォーム", color: "#2563eb", bg: "#eff6ff", stars: "★★" },
  phone: { label: "電話のみ", short: "☎ 電話", color: "#d97706", bg: "#fffbeb", stars: "★" },
  research: { label: "要調査", short: "… 要調査", color: "#64748b", bg: "#f1f5f9", stars: "—" },
};

export type Company = {
  id: string;
  no: number; // 企業NO（自動採番）
  name: string;
  president: string; // 代表者
  contact?: string; // 担当者
  phone: string;
  email?: string;
  url: string;
  formUrl?: string;
  address: string;
  industry: string;
  approach: Approach;
  fitScore: number; // AIの相性スコア(0-10)
  insight: string; // AI分析の一言
};

export type SalesList = {
  id: string;
  name: string;
  condition: string;
  companyIds: string[];
};

// 営業文面（2本＝A/B）
export type Template = {
  variant: "A" | "B";
  label: string;
  concept: string;
  color: string;
  bg: string;
  subject: string;
  body: string;
};

// 案件の6フェーズ
export type PhaseKey =
  | "リード取得"
  | "初回面談済"
  | "提案済"
  | "検討中"
  | "失注"
  | "成約";

export const DEAL_PHASES: {
  key: PhaseKey;
  no: number;
  color: string;
  bg: string;
}[] = [
  { key: "リード取得", no: 1, color: "#2563eb", bg: "#eff6ff" },
  { key: "初回面談済", no: 2, color: "#0891b2", bg: "#ecfeff" },
  { key: "提案済", no: 3, color: "#7c3aed", bg: "#f5f3ff" },
  { key: "検討中", no: 4, color: "#ea580c", bg: "#fff7ed" },
  { key: "失注", no: 5, color: "#64748b", bg: "#f1f5f9" },
  { key: "成約", no: 6, color: "#16a34a", bg: "#f0fdf4" },
];

export function phaseMeta(key: PhaseKey) {
  return DEAL_PHASES.find((p) => p.key === key) ?? DEAL_PHASES[0];
}

export type Deal = {
  id: string;
  no: number; // 案件番号
  companyId: string;
  product: string; // 商材
  phase: PhaseKey;
  amount?: number; // 請求（見込）金額
  contractDate?: string; // 成約日
  nextAction?: string; // 次にやること
  nextActionDate?: string;
};

// 打合せ（AI議事録）
export type Meeting = {
  companyId: string;
  date: string;
  transcript: string; // 貼り付けた文字起こし/メモ
  summary: string[]; // AI: 要点
  decisions: string[]; // AI: 決まったこと
  nextActions: string[]; // AI: 次にやること
};

// 書類（見積・請求）
export type DocItem = { name: string; qty: number; unit: number };
export type Doc = {
  id: string;
  kind: "見積書" | "請求書";
  no: string;
  companyId: string;
  date: string;
  items: DocItem[];
};

export const yen = (n: number | null | undefined) =>
  n == null ? "—" : "¥" + n.toLocaleString("ja-JP");

export const jdate = (d: string | Date | null | undefined) =>
  d ? new Date(d).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" }) : "—";
