"use client";

import { m, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { lugares } from "@/data/contenido";

/** El scroll recorre los lugares; también se puede tocar cada nombre. */
export function Moquegua() {
  const ref = useRef<HTMLElement>(null);
  const [activo, setActivo] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setActivo(Math.min(lugares.length - 1, Math.max(0, Math.floor(p * lugares.length)))),
  );

  const ir = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const inicio = el.getBoundingClientRect().top + window.scrollY;
    const recorrido = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: inicio + ((i + 0.5) / lugares.length) * recorrido });
  };

  return (
    <section
      id="moquegua"
      ref={ref}
      style={{ height: `${100 + lugares.length * 50}svh` }}
      className="relative scroll-mt-0 bg-petroleo text-marfil"
      aria-labelledby="titulo-moquegua"
    >
      <div className="sticky top-0 flex h-svh min-h-[34rem] flex-col overflow-hidden">
        {lugares.map((l, i) => (
          <div
            key={l.id}
            aria-hidden={i !== activo}
            className={`absolute inset-0 transition-[clip-path] duration-1000 ease-viaje ${
              i <= activo ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(100%_0_0_0)]"
            }`}
          >
            <Image
              src={l.foto}
              alt={`${l.nombre}, Moquegua`}
              fill
              quality={85}
              sizes="(max-aspect-ratio: 4/3) 135vh, 100vw"
              style={{ objectPosition: l.posicion }}
              className={`object-cover transition-transform duration-[2.2s] ease-salida ${
                i === activo ? "scale-100" : "scale-110"
              }`}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_29_34/0.94),rgb(8_29_34/0.55)_55%,rgb(8_29_34/0.45)_65%,rgb(8_29_34/0.82)_85%)] lg:bg-[linear-gradient(to_top,rgb(8_29_34/0.8),transparent_42%),linear-gradient(to_right,rgb(8_29_34/0.92),rgb(8_29_34/0.6)_45%,rgb(8_29_34/0.15)_80%)]" />

        <div className="marco relative flex flex-1 flex-col justify-between pt-24 pb-20 lg:pt-32 lg:pb-16">
          <div>
            <h2 id="titulo-moquegua" className="titulo-2">
              Moquegua, al salir por la puerta
            </h2>
            <p className="mt-3 max-w-[44ch] text-arena">
              Lugares de la ciudad y la región para descubrir durante tu estancia. No forman parte de los servicios del
              hotel.
            </p>
          </div>

          <div className="grid gap-y-5 lg:grid-cols-12 lg:items-end lg:gap-x-10">
            <ul className="lg:col-span-8">
              {lugares.map((l, i) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => ir(i)}
                    aria-current={i === activo}
                    className={`titulo block py-1 text-left text-[clamp(2rem,min(6.4vw,9svh),6.25rem)]! transition-[color,translate] duration-500 ease-salida ${
                      i === activo ? "text-marfil lg:translate-x-4" : "text-marfil/50 hover:text-marfil/80"
                    }`}
                  >
                    {l.nombre}
                  </button>
                </li>
              ))}
            </ul>
            <m.p
              key={activo}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.2, 0.75, 0.2, 1] }}
              className="min-h-[7.5rem] max-w-[42ch] text-lg lg:col-span-4 lg:pb-3"
            >
              {lugares[activo].texto}
            </m.p>
          </div>
        </div>
      </div>
    </section>
  );
}
