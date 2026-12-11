"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Titulo } from "@/components/Aparece";
import { Ventana } from "@/components/Ventana";
import { galeria, type Forma } from "@/data/contenido";

const forma: Record<Forma, string> = {
  alta: "aspect-[3/4] h-full",
  cuadrada: "aspect-square h-3/5",
  panoramica: "aspect-[16/10] h-[72%] max-lg:h-1/2",
};

export function Galeria() {
  const cinta = useRef<HTMLDivElement>(null);
  const arrastre = useRef({ activo: false, x: 0, inicio: 0, movido: false });
  const [abierta, setAbierta] = useState<number | null>(null);

  const mover = (d: number) => cinta.current?.scrollBy({ left: d * window.innerWidth * 0.6, behavior: "smooth" });
  const pasar = useCallback(
    (d: number) => setAbierta((i) => (i === null ? i : (i + d + galeria.length) % galeria.length)),
    [],
  );

  useEffect(() => {
    if (abierta === null) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") pasar(1);
      if (e.key === "ArrowLeft") pasar(-1);
    };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [abierta, pasar]);

  const soltar = () => {
    arrastre.current.activo = false;
  };
  const flecha = "grid size-13 place-items-center bg-petroleo text-marfil transition-colors hover:bg-laguna";

  return (
    <section id="galeria" className="overflow-hidden bg-marfil py-24 lg:py-36">
      <div className="marco flex items-end justify-between gap-6">
        <Titulo lineas={["Galería"]} />
        <div className="flex gap-2">
          <button type="button" onClick={() => mover(-1)} aria-label="Fotos anteriores" className={flecha}>
            <ChevronLeft strokeWidth={1.5} />
          </button>
          <button type="button" onClick={() => mover(1)} aria-label="Más fotos" className={flecha}>
            <ChevronRight strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div
        ref={cinta}
        className="sin-barra mt-10 flex h-[62svh] max-h-[42rem] min-h-[24rem] cursor-grab gap-4 overflow-x-auto px-[clamp(1.25rem,4.5vw,5rem)] active:cursor-grabbing lg:mt-16 lg:gap-8"
        onPointerDown={(e) => {
          arrastre.current = {
            activo: e.pointerType === "mouse",
            x: e.clientX,
            inicio: cinta.current?.scrollLeft ?? 0,
            movido: false,
          };
        }}
        onPointerMove={(e) => {
          const a = arrastre.current;
          if (!a.activo || !cinta.current) return;
          if (Math.abs(e.clientX - a.x) > 6) a.movido = true;
          cinta.current.scrollLeft = a.inicio - (e.clientX - a.x);
        }}
        onPointerUp={soltar}
        onPointerLeave={soltar}
      >
        {galeria.map((g, i) => (
          <button
            key={g.alt}
            type="button"
            aria-label={`Ampliar: ${g.alt}`}
            onClick={(e) => {
              // Un arrastre con el ratón no debe abrir la foto; el teclado (detail 0) sí.
              if (e.detail === 0 || !arrastre.current.movido) setAbierta(i);
            }}
            className={`group relative shrink-0 overflow-hidden focus-visible:-outline-offset-4 ${forma[g.forma]} ${
              g.forma === "alta" ? "" : i % 2 ? "self-end" : "self-start"
            }`}
          >
            <Image
              src={g.src}
              alt={g.alt}
              fill
              draggable={false}
              placeholder="blur"
              sizes="(min-width:1024px) 45vw, 85vw"
              className="object-cover transition-transform duration-[1.2s] ease-salida group-hover:scale-[1.05]"
            />
          </button>
        ))}
      </div>

      <Ventana abierta={abierta !== null} alCerrar={() => setAbierta(null)} etiqueta="Foto ampliada">
        {abierta !== null && (
          <figure className="flex h-full flex-col">
            <div className="relative min-h-0 flex-1">
              <Image
                key={abierta}
                src={galeria[abierta].src}
                alt={galeria[abierta].alt}
                fill
                quality={85}
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-6 px-5 py-4 lg:px-10">
              <span>{galeria[abierta].alt}</span>
              <span className="flex shrink-0 gap-2">
                <button type="button" onClick={() => pasar(-1)} aria-label="Foto anterior" className="grid size-12 place-items-center bg-laguna">
                  <ChevronLeft strokeWidth={1.5} />
                </button>
                <button type="button" onClick={() => pasar(1)} aria-label="Foto siguiente" className="grid size-12 place-items-center bg-laguna">
                  <ChevronRight strokeWidth={1.5} />
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </Ventana>
    </section>
  );
}
