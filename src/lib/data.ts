// LeadQUEST デモ — モックデータ（登場人物）。実在の企業ではありません。
import type { Company, SalesList, Template, Deal, Meeting, Doc } from "./types";

// ツアーの主役
export const HERO_ID = "c1";

export const COMPANIES: Company[] = [
  {
    id: "c1",
    no: 1,
    name: "株式会社ミナト製作所",
    president: "港 誠一",
    contact: "総務部 井上さん",
    phone: "03-1234-5678",
    email: "info@minato-ss.example.jp",
    url: "https://minato-ss.example.jp",
    formUrl: "https://minato-ss.example.jp/contact",
    address: "東京都大田区蒲田5-1-1",
    industry: "製造業（金属加工）",
    approach: "form",
    fitScore: 9,
    insight:
      "従業員80名の金属加工。受発注・在庫がFAXと手書き中心で、業務効率化ニーズが高い。社長が現場出身で決裁が速い。",
  },
  {
    id: "c2",
    no: 2,
    name: "丸和建設株式会社",
    president: "丸山 和夫",
    contact: "工事部 高橋さん",
    phone: "03-2345-6789",
    email: "office@maruwa-const.example.jp",
    url: "https://maruwa-const.example.jp",
    formUrl: "https://maruwa-const.example.jp/inquiry",
    address: "東京都足立区千住3-8-2",
    industry: "建設業",
    approach: "form",
    fitScore: 8,
    insight: "現場写真と日報の管理が紙。若手が少なく、事務の自動化に前向き。",
  },
  {
    id: "c3",
    no: 3,
    name: "シンワ物流株式会社",
    president: "新田 昌宏",
    phone: "03-3456-7890",
    email: "contact@shinwa-logi.example.jp",
    url: "https://shinwa-logi.example.jp",
    address: "東京都江東区新木場2-4-6",
    industry: "運輸・物流",
    approach: "mail",
    fitScore: 7,
    insight: "配車と請求の突合に工数。メール到達性が高く、初回接触はメール向き。",
  },
  {
    id: "c4",
    no: 4,
    name: "大田電子工業株式会社",
    president: "大田 光雄",
    phone: "03-4567-8901",
    url: "https://ota-denshi.example.jp",
    address: "東京都大田区大森西7-2-3",
    industry: "製造業（電子部品）",
    approach: "phone",
    fitScore: 6,
    insight: "問い合わせフォーム・メール非公開。電話でのアプローチが有効。",
  },
  {
    id: "c5",
    no: 5,
    name: "みどり食品株式会社",
    president: "緑川 みどり",
    contact: "管理部 佐々木さん",
    phone: "03-5678-9012",
    email: "info@midori-foods.example.jp",
    url: "https://midori-foods.example.jp",
    formUrl: "https://midori-foods.example.jp/form",
    address: "東京都板橋区舟渡1-5-9",
    industry: "食品製造",
    approach: "form",
    fitScore: 7,
    insight: "受注・賞味期限管理をExcelで運用。多店舗展開でKPIの見える化を求めている。",
  },
];

export const COMPANY_BY_ID: Record<string, Company> = Object.fromEntries(
  COMPANIES.map((c) => [c.id, c])
);

export const SALES_LIST: SalesList = {
  id: "l1",
  name: "東京・製造業リスト",
  condition: "東京都 × 製造業／業務改善ニーズがありそうな中小企業",
  companyIds: COMPANIES.map((c) => c.id),
};

// /lists のファネル（営業リスト一覧）。tour が開くのは l1。
export type ListFunnel = {
  id: string;
  name: string;
  product: string;
  collected: number;
  templates: number;
  sent: number;
  called: number;
  responded: number;
};

export const LIST_FUNNELS: ListFunnel[] = [
  { id: "l1", name: "東京・製造業リスト", product: "業務ツールの鬼", collected: 5, templates: 2, sent: 2, called: 1, responded: 0 },
  { id: "l2", name: "業務改善ツール 営業", product: "業務ツールの鬼", collected: 138, templates: 2, sent: 46, called: 7, responded: 3 },
];

// 営業文面（AIが作る2パターン）— 主役ミナト製作所向け
export const TEMPLATES: Template[] = [
  {
    variant: "A",
    label: "パターンA",
    concept: "課題に寄り添う",
    color: "#2563eb",
    bg: "#eff6ff",
    subject: "受発注・在庫の手作業、仕組みで減らしませんか？",
    body: `株式会社ミナト製作所
港 誠一 様

突然のご連絡失礼いたします。合同会社サンボックスの佐藤と申します。

金属加工の現場では、受発注や在庫の管理がFAX・手書き中心で、
転記ミスや探す手間に時間を取られがちだと伺います。

私たちは、そうした「毎日の手作業」を御社の業務に合わせて
自動化するお手伝いをしております。まずは御社の困りごとを
5分ほどお聞かせいただけませんか。

▼ 導入事例はこちら
https://sunbox.example.jp/works

合同会社サンボックス 佐藤`,
  },
  {
    variant: "B",
    label: "パターンB",
    concept: "メリットを前面に",
    color: "#7c3aed",
    bg: "#f5f3ff",
    subject: "月80時間の事務作業を、自動化で取り戻しませんか",
    body: `株式会社ミナト製作所
港 誠一 様

はじめまして。合同会社サンボックスの佐藤です。

同規模の製造業様では、受発注・在庫・請求まわりの自動化で
月およそ80時間の事務作業を削減した実績があります。
空いた時間を、本来の「ものづくり」に回せます。

御社にどれだけ効果が出そうか、無料で簡易診断いたします。
15分ほどお時間をいただけないでしょうか。

▼ 30秒でわかるサービス紹介
https://sunbox.example.jp/lp

合同会社サンボックス 佐藤`,
  },
];

// 案件（受け・6フェーズ）。主役ミナトは初期は「未案件化リード」で、ツアーのアポで案件化する。
export const DEALS: Deal[] = [
  {
    id: "d2",
    no: 12,
    companyId: "c2",
    product: "業務ツールの鬼",
    phase: "提案済",
    amount: 350000,
    nextAction: "見積の追客（社内稟議の状況を確認）",
    nextActionDate: "2026-07-08",
  },
  {
    id: "d3",
    no: 11,
    companyId: "c3",
    product: "営業管理ツール",
    phase: "検討中",
    amount: 240000,
    nextAction: "他社比較の論点に回答資料を送付",
    nextActionDate: "2026-07-06",
  },
  {
    id: "d5",
    no: 10,
    companyId: "c5",
    product: "KPI管理カスタマイズ",
    phase: "初回面談済",
    nextAction: "現状のExcel運用をヒアリング",
    nextActionDate: "2026-07-04",
  },
  {
    id: "d4",
    no: 8,
    companyId: "c4",
    product: "業務ツールの鬼",
    phase: "成約",
    amount: 450000,
    contractDate: "2026-06-20",
    nextAction: "着手金の入金確認・キックオフ日程調整",
    nextActionDate: "2026-07-03",
  },
];

// アポ獲得時に主役ミナトへ作られる案件（リード取得フェーズ）
export const HERO_DEAL: Deal = {
  id: "d1",
  no: 13,
  companyId: HERO_ID,
  product: "業務ツールの鬼",
  phase: "リード取得",
  nextAction: "初回打合せの日程調整（オンライン30分）",
  nextActionDate: "2026-07-07",
};

// 打合せ（AI議事録）— 丸和建設の初回商談
export const MEETING: Meeting = {
  companyId: "c2",
  date: "2026-07-01",
  transcript: `（商談メモ／録音の文字起こしを貼り付け）
高橋様：現場の日報がまだ紙で、事務が毎晩まとめ直してる。写真も別で探すのが大変。
佐藤：日報と写真を1つにまとめて、自動で集計する形にできます。
高橋様：金額感は？だいたいでいい。
佐藤：御社の項目に合わせた作り込みで35万前後、月の土台代は別で2万です。
高橋様：来週の役員会にかけたい。提案書と見積があると通しやすい。
佐藤：では今週中に提案書と見積をお出しします。`,
  summary: [
    "現場日報が紙運用。事務が毎晩まとめ直し＋写真探しに工数。",
    "日報と写真の一元化・自動集計にニーズ。",
    "予算感は初期35万前後＋月額の土台代2万で反応良好。",
  ],
  decisions: [
    "御社項目に合わせた作り込みで進める方向。",
    "来週の役員会に諮る。提案書＋見積が必要。",
  ],
  nextActions: [
    "今週中に提案書を作成して送付（担当：佐藤）",
    "同時に見積書（初期35万＋月額2万）を作成",
    "役員会後にフォロー連絡",
  ],
};

// 書類（見積・請求）
export const DOCS: Doc[] = [
  {
    id: "doc1",
    kind: "見積書",
    no: "Q-2026-0012",
    companyId: "c2",
    date: "2026-07-02",
    items: [
      { name: "業務ツールの鬼 初期構築（日報・写真一元化）", qty: 1, unit: 350000 },
      { name: "月額 土台・保守（クラウド利用料）", qty: 1, unit: 20000 },
    ],
  },
  {
    id: "doc2",
    kind: "請求書",
    no: "I-2026-0008",
    companyId: "c4",
    date: "2026-06-25",
    items: [
      { name: "業務ツールの鬼 初期構築 着手金", qty: 1, unit: 225000 },
    ],
  },
];

// KPI（今月）
export const KPI = {
  month: "2026年7月",
  metrics: [
    { key: "form", label: "フォーム送信", value: 40, target: 60, color: "#2563eb" },
    { key: "mail", label: "メール送信", value: 8, target: 20, color: "#2563eb" },
    { key: "phone", label: "電話確認", value: 8, target: 20, color: "#2563eb" },
    { key: "meeting", label: "面談", value: 4, target: 8, color: "#16a34a" },
    { key: "won", label: "受注", value: 1, target: 4, color: "#16a34a" },
  ],
  funnel: [
    { label: "送信・架電", value: 56, color: "#2563eb" },
    { label: "反応", value: 3, color: "#0891b2" },
    { label: "提案", value: 2, color: "#7c3aed" },
    { label: "成約", value: 1, color: "#16a34a" },
  ],
  wonAmount: 450000,
};

// ホーム「今日やること」
export const TODOS = DEALS
  .filter((d) => d.nextAction && d.nextActionDate)
  .map((d) => ({
    id: d.id,
    date: d.nextActionDate!,
    company: COMPANY_BY_ID[d.companyId].name,
    content: d.nextAction!,
    phase: d.phase,
  }));
