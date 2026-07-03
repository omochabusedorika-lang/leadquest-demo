// デモ用の軽量アイコン。絵文字ベース（LeadQUESTのUIは絵文字基調）。
type P = { className?: string };
const mk = (glyph: string) =>
  function Icon({ className }: P) {
    return (
      <span className={className} aria-hidden style={{ lineHeight: 1 }}>
        {glyph}
      </span>
    );
  };

export const IconSparkles = mk("✨");
export const IconArrowRight = mk("→");
export const IconCheckCircle = mk("✓");
export const IconReset = mk("↺");
export const IconChevronRight = mk("›");
export const IconShield = mk("🛡");
export const IconLock = mk("🔒");
export const IconCloud = mk("☁");
export const IconMail = mk("✉");
export const IconForm = mk("📝");
export const IconPhone = mk("☎");
export const IconBolt = mk("⚡");
export const IconHome = mk("🏠");
export const IconList = mk("⚔️");
export const IconBuilding = mk("🏢");
export const IconDeal = mk("📋");
export const IconMic = mk("🎙");
export const IconDoc = mk("🧾");
export const IconChart = mk("📊");
