import { createContext, useContext, useState, type ReactNode } from "react";

interface ScopeContextType {
  unidade: string;
  area: string;
  divisao: string;
  projeto: string;
  gerente: string;
  setUnidade: (v: string) => void;
  setArea: (v: string) => void;
  setDivisao: (v: string) => void;
  setProjeto: (v: string) => void;
  setGerente: (v: string) => void;
  clearScope: () => void;
}

const ScopeContext = createContext<ScopeContextType | null>(null);

export function ScopeProvider({ children }: { children: ReactNode }) {
  const [unidade, setUnidade] = useState("");
  const [area, setArea] = useState("");
  const [divisao, setDivisao] = useState("");
  const [projeto, setProjeto] = useState("");
  const [gerente, setGerente] = useState("");

  const clearScope = () => {
    setUnidade("");
    setArea("");
    setDivisao("");
    setProjeto("");
    setGerente("");
  };

  return (
    <ScopeContext.Provider
      value={{ unidade, area, divisao, projeto, gerente, setUnidade, setArea, setDivisao, setProjeto, setGerente, clearScope }}
    >
      {children}
    </ScopeContext.Provider>
  );
}

export function useScope() {
  const ctx = useContext(ScopeContext);
  if (!ctx) throw new Error("useScope must be used within ScopeProvider");
  return ctx;
}
