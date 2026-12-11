"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/** Añade la clase `visto` la primera vez que el elemento entra en pantalla. */
export function useVisto<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("visto");
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function Telon({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useVisto<HTMLDivElement>();
  // El observador mira el contenedor: un elemento recortado por clip-path no cuenta como visible.
  return (
    <div ref={ref} className={className}>
      <div className="telon h-full">{children}</div>
    </div>
  );
}

export function Titulo({
  lineas,
  as: Tag = "h2",
  className = "titulo",
  id,
}: {
  lineas: string[];
  as?: ElementType;
  className?: string;
  id?: string;
}) {
  const ref = useVisto<HTMLHeadingElement>();
  return (
    <Tag ref={ref} id={id} className={className} aria-label={lineas.join(" ")}>
      {lineas.map((l, i) => (
        <span key={l} className="linea" aria-hidden="true">
          <span style={{ "--i": i } as React.CSSProperties}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
