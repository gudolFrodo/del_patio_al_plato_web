import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  aplicarIdioma,
  aplicarTema,
  guardarIdioma,
  guardarTema,
  leerIdioma,
  leerTema,
  tx,
  type IdiomaSitio,
  type TemaSitio,
} from "@/lib/preferencias";

type PreferenciasValue = {
  tema: TemaSitio;
  idioma: IdiomaSitio;
  setTema: (tema: TemaSitio) => void;
  setIdioma: (idioma: IdiomaSitio) => void;
  toggleTema: () => void;
  toggleIdioma: () => void;
  t: <T>(es: T, en: T) => T;
};

const PreferenciasContext = createContext<PreferenciasValue | null>(null);

export function PreferenciasProvider({ children }: { children: ReactNode }) {
  const [tema, setTemaState] = useState<TemaSitio>(() => (typeof window === "undefined" ? "light" : leerTema()));
  const [idioma, setIdiomaState] = useState<IdiomaSitio>(() => (typeof window === "undefined" ? "es" : leerIdioma()));

  useEffect(() => {
    aplicarTema(tema);
    guardarTema(tema);
  }, [tema]);

  useEffect(() => {
    aplicarIdioma(idioma);
    guardarIdioma(idioma);
  }, [idioma]);

  const value = useMemo<PreferenciasValue>(() => ({
    tema,
    idioma,
    setTema: setTemaState,
    setIdioma: setIdiomaState,
    toggleTema: () => setTemaState((actual) => (actual === "dark" ? "light" : "dark")),
    toggleIdioma: () => setIdiomaState((actual) => (actual === "en" ? "es" : "en")),
    t: (es, en) => tx(idioma, es, en),
  }), [tema, idioma]);

  return <PreferenciasContext.Provider value={value}>{children}</PreferenciasContext.Provider>;
}

export function usePreferencias() {
  const value = useContext(PreferenciasContext);
  if (!value) throw new Error("usePreferencias needs PreferenciasProvider");
  return value;
}
