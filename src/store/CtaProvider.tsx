"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// デモのCTA（今すぐ使う=申込フォーム / 相談したい=TIMEREX / よくある質問）のモーダル状態
export type CtaModal = "signup" | "consult" | "faq" | null;

const Ctx = createContext<{ open: CtaModal; setOpen: (m: CtaModal) => void } | null>(null);

export function CtaProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<CtaModal>(null);
  return <Ctx.Provider value={{ open, setOpen }}>{children}</Ctx.Provider>;
}

export function useCta() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCta must be used within CtaProvider");
  return c;
}
