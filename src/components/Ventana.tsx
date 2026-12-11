"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/** Diálogo nativo a pantalla completa: foco atrapado y cierre con Escape incluidos. */
export function Ventana({
  abierta,
  alCerrar,
  etiqueta,
  children,
}: {
  abierta: boolean;
  alCerrar: () => void;
  etiqueta: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierta && !d.open) d.showModal();
    if (!abierta && d.open) d.close();
    document.body.style.overflow = abierta ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierta]);
  return (
    <dialog
      ref={ref}
      aria-label={etiqueta}
      onClose={alCerrar}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-petroleo text-marfil"
    >
      {abierta && (
        <>
          {children}
          <button
            type="button"
            onClick={alCerrar}
            aria-label="Cerrar"
            className="absolute top-4 right-4 z-10 grid size-12 place-items-center bg-petroleo transition-colors hover:bg-laguna"
          >
            <X strokeWidth={1.5} />
          </button>
        </>
      )}
    </dialog>
  );
}
