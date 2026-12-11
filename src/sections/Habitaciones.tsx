"use client";

import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Titulo } from "@/components/Aparece";
import { useConsulta } from "@/components/Proveedores";
import { Ventana } from "@/components/Ventana";
import { habitaciones } from "@/data/habitaciones";

const viaje = [0.76, 0, 0.18, 1] as const;
const salida = [0.2, 0.75, 0.2, 1] as const;

export function Habitaciones() {
  const [actual, setActual] = useState(0);
  const [foto, setFoto] = useState(0);
  const [punto, setPunto] = useState<number | null>(null);
  const [video, setVideo] = useState(false);
  const pestanas = useRef<(HTMLButtonElement | null)[]>([]);
  const { elegir } = useConsulta();
  const h = habitaciones[actual];

  const ir = (i: number, enfocar = false) => {
    const n = (i + habitaciones.length) % habitaciones.length;
    setActual(n);
    setFoto(0);
    setPunto(null);
    const p = pestanas.current[n];
    if (enfocar) p?.focus({ preventScroll: true });
    const lista = p?.parentElement;
    if (p && lista) lista.scrollTo({ left: p.offsetLeft - lista.offsetLeft - 20, behavior: "smooth" });
  };
  const verFoto = (i: number) => {
    setPunto(null);
    setFoto((i + h.fotos.length) % h.fotos.length);
  };

  const flecha = "grid size-13 place-items-center bg-petroleo text-marfil transition-colors hover:bg-laguna";

  return (
    <section id="habitaciones" className="bg-marfil py-24 lg:py-36">
      <div className="marco">
        <Titulo lineas={["Habitaciones"]} />
        <p className="mt-6 max-w-[48ch] text-lg">
          Cuatro maneras de quedarse. Toca los puntos de cada foto para ver lo que tiene la habitación.
        </p>

        <div
          role="tablist"
          aria-label="Tipos de habitación"
          className="sin-barra -mx-5 mt-10 flex gap-8 overflow-x-auto px-5 pt-2 lg:mx-0 lg:mt-16 lg:gap-14 lg:px-0"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") ir(actual + 1, true);
            if (e.key === "ArrowLeft") ir(actual - 1, true);
          }}
        >
          {habitaciones.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => {
                pestanas.current[i] = el;
              }}
              id={`pestana-${x.id}`}
              role="tab"
              type="button"
              aria-selected={i === actual}
              aria-controls="panel-habitacion"
              tabIndex={i === actual ? 0 : -1}
              onClick={() => ir(i)}
              className={`relative shrink-0 pb-3 font-display text-[clamp(1.9rem,3.4vw,3.25rem)] leading-tight font-medium transition-colors duration-300 focus-visible:-outline-offset-2 ${
                i === actual ? "text-petroleo" : "text-petroleo/65 hover:text-petroleo"
              }`}
            >
              {x.nombreCorto}
              {i === actual && (
                <m.span
                  layoutId="marca-habitacion"
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-cobre"
                  transition={{ duration: 0.5, ease: viaje }}
                />
              )}
            </button>
          ))}
        </div>

        <div
          id="panel-habitacion"
          role="tabpanel"
          aria-labelledby={`pestana-${h.id}`}
          className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12"
        >
          <div className="flex min-w-0 flex-col gap-3 lg:col-span-7 lg:flex-row-reverse lg:items-start">
            <m.div
              className="relative aspect-[4/5] w-full min-w-0 flex-1 touch-pan-y overflow-hidden bg-arena lg:w-auto"
              onPanEnd={(_, { offset }) => {
                if (Math.abs(offset.x) > 60 && Math.abs(offset.x) > Math.abs(offset.y)) verFoto(foto + (offset.x < 0 ? 1 : -1));
              }}
              onMouseLeave={() => setPunto(null)}
            >
              <AnimatePresence initial={false}>
                <m.div
                  key={`${h.id}-${foto}`}
                  initial={{ clipPath: "inset(0% 0% 0% 100%)", zIndex: 1 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", zIndex: 1 }}
                  exit={{ opacity: 0.99, zIndex: 0 }}
                  transition={{ duration: 0.8, ease: viaje }}
                  className="absolute inset-0"
                >
                  <Image
                    src={h.fotos[foto].src}
                    alt={h.fotos[foto].alt}
                    fill
                    draggable={false}
                    placeholder="blur"
                    quality={85}
                    sizes="(min-width: 1024px) 50vw, 92vw"
                    className="object-cover"
                  />
                </m.div>
              </AnimatePresence>

              {foto === 0 &&
                h.puntos.map((p, i) => (
                  <button
                    key={h.id + p.titulo}
                    type="button"
                    aria-expanded={punto === i}
                    aria-label={p.titulo}
                    onClick={() => setPunto(i)}
                    onMouseEnter={() => matchMedia("(hover: hover)").matches && setPunto(i)}
                    onFocus={(e) => e.currentTarget.matches(":focus-visible") && setPunto(i)}
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                    className="absolute z-10 grid size-12 -translate-1/2 place-items-center"
                  >
                    <span
                      className={`block size-4 rotate-45 border-2 border-marfil shadow-[0_0_0_5px_rgb(8_29_34/0.4)] transition-[scale,background-color] duration-300 ease-salida ${
                        punto === i ? "scale-125 bg-cobre" : "bg-petroleo/70"
                      }`}
                    />
                  </button>
                ))}

              <AnimatePresence mode="wait">
                {foto === 0 && punto !== null && (
                  <m.div
                    key={punto}
                    role="status"
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: salida }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-petroleo px-5 py-4 text-marfil lg:right-auto lg:w-sm lg:px-7 lg:py-5"
                  >
                    <p className="titulo-2 text-[1.5rem]!">{h.puntos[punto].titulo}</p>
                    <p className="mt-1 text-[0.97rem] text-arena">{h.puntos[punto].texto}</p>
                  </m.div>
                )}
              </AnimatePresence>
            </m.div>

            <div className="sin-barra flex gap-3 overflow-x-auto lg:w-20 lg:flex-col">
              {h.fotos.map((f, i) => (
                <button
                  key={f.alt}
                  type="button"
                  onClick={() => verFoto(i)}
                  aria-label={`Ver foto ${i + 1} de ${h.fotos.length}: ${f.alt}`}
                  aria-current={foto === i}
                  className={`relative aspect-[4/5] w-16 shrink-0 overflow-hidden transition-opacity duration-300 focus-visible:-outline-offset-2 lg:w-20 ${
                    foto === i ? "opacity-100" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={f.src} alt="" fill sizes="80px" className="object-cover" />
                  {foto === i && <span className="absolute inset-x-0 bottom-0 h-1 bg-cobre" />}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <AnimatePresence mode="wait" initial={false}>
              <m.div key={h.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
                <h3 className="titulo-2 text-[clamp(2rem,3.2vw,3.1rem)]!">{h.nombre}</h3>
                <p className="mt-4 max-w-[44ch] text-lg">{h.descripcion}</p>

                <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 border-y border-petroleo/20 py-6">
                  <div>
                    <dt className="text-sm text-petroleo/75">Camas</dt>
                    <dd className="mt-1 font-semibold">{h.camas}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-petroleo/75">Capacidad referencial</dt>
                    <dd className="mt-1 font-semibold">{h.capacidad}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-sm text-petroleo/75">Tarifa</dt>
                    <dd className="mt-1 font-semibold">{h.precio ?? "A consultar según fechas"}</dd>
                  </div>
                </dl>

                <h4 className="mt-7 font-semibold">En la habitación</h4>
                <ul className="mt-3 gap-x-8 sm:columns-2">
                  {h.servicios.map((s) => (
                    <li key={s} className="break-inside-avoid py-1.5 leading-snug">
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <a href="#reservar" onClick={() => elegir(h.id)} className="boton">
                    Consultar disponibilidad
                  </a>
                  {h.video && (
                    <button type="button" onClick={() => setVideo(true)} className="enlace">
                      <Play size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                      Ver recorrido
                    </button>
                  )}
                </div>
              </m.div>
            </AnimatePresence>

            <div className="mt-10 flex gap-2 lg:mt-auto lg:pt-10">
              <button type="button" onClick={() => ir(actual - 1)} aria-label="Habitación anterior" className={flecha}>
                <ChevronLeft strokeWidth={1.5} />
              </button>
              <button type="button" onClick={() => ir(actual + 1)} aria-label="Habitación siguiente" className={flecha}>
                <ChevronRight strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Ventana abierta={video} alCerrar={() => setVideo(false)} etiqueta={`Recorrido en video: ${h.nombre}`}>
        <div className="grid h-full place-items-center p-4">
          <video src={h.video} controls autoPlay muted playsInline className="h-[min(88dvh,52rem)] w-auto max-w-full" />
        </div>
      </Ventana>
    </section>
  );
}
