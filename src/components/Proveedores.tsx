"use client";

import { LazyMotion, MotionConfig, domMax } from "motion/react";
import { createContext, useContext, useState, type ReactNode } from "react";

type Consulta = { habitacion: string; elegir: (id: string) => void };
const ConsultaContext = createContext<Consulta>({ habitacion: "", elegir: () => {} });

/** Comparte la habitación elegida entre la sección de habitaciones y la reserva. */
export const useConsulta = () => useContext(ConsultaContext);

export function Proveedores({ children }: { children: ReactNode }) {
  const [habitacion, elegir] = useState("");
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        <ConsultaContext.Provider value={{ habitacion, elegir }}>{children}</ConsultaContext.Provider>
      </LazyMotion>
    </MotionConfig>
  );
}
