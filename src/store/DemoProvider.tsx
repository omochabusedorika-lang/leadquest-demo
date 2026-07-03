"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * デモの可変状態。基礎データ(data.ts)は静的。
 * ここでは「送信した」「アポが取れて案件化した」等の操作結果と、送信モードをのせて、
 * どこからでも初期状態に戻せる(reset)。localStorage で全リロードでも状態維持。
 * 実際のDB・送信・AIには一切つながらない。
 */

export type SendMode = "auto" | "manual";

type DemoState = {
  sendMode: SendMode;
  heroSent: boolean; // 主役ミナトへ自動送信した
  heroWon: boolean; // 主役ミナトのアポが取れて案件化した
};

const DEFAULT: DemoState = { sendMode: "auto", heroSent: false, heroWon: false };
const STORAGE_KEY = "leadquest-demo-v1";

interface DemoCtx extends DemoState {
  setSendMode: (m: SendMode) => void;
  sendHero: () => void;
  winHero: () => void;
  resetDemo: () => void;
  hydrated: boolean;
}

const Ctx = createContext<DemoCtx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(DEFAULT);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...DEFAULT, ...JSON.parse(raw) });
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state, hydrated]);

  const value = useMemo<DemoCtx>(
    () => ({
      ...state,
      hydrated,
      setSendMode: (m) => setState((s) => ({ ...s, sendMode: m })),
      sendHero: () => setState((s) => ({ ...s, heroSent: true })),
      winHero: () => setState((s) => ({ ...s, heroWon: true, heroSent: true })),
      resetDemo: () => {
        setState(DEFAULT);
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
      },
    }),
    [state, hydrated]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDemo(): DemoCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
