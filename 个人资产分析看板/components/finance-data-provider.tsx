"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { financeData } from "@/lib/data";
import { normalizeFinanceData } from "@/lib/normalize";
import type { FinanceData } from "@/lib/types";

const STORAGE_KEY = "finance-dashboard-data";

type FinanceDataContextValue = {
  data: FinanceData;
  setData: (next: FinanceData) => void;
  resetData: () => void;
};

const FinanceDataContext = createContext<FinanceDataContextValue | null>(null);

export function FinanceDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setDataState] = useState<FinanceData>(financeData);

  useEffect(() => {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (!cached) return;
    try {
      const parsed = JSON.parse(cached);
      setDataState(normalizeFinanceData(parsed));
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const setData = (next: FinanceData) => {
    const normalized = normalizeFinanceData(next);
    setDataState(normalized);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  };

  const resetData = () => {
    setDataState(financeData);
    localStorage.removeItem(STORAGE_KEY);
  };

  const value = useMemo(() => ({ data, setData, resetData }), [data]);

  return <FinanceDataContext.Provider value={value}>{children}</FinanceDataContext.Provider>;
}

export function useFinanceData() {
  const ctx = useContext(FinanceDataContext);
  if (!ctx) {
    throw new Error("useFinanceData must be used within FinanceDataProvider");
  }
  return ctx;
}
