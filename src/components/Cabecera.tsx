"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, m, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navegacion, site, whatsappUrl } from "@/config/site";
import { Logo } from "./Logo";

export function Cabecera({ solida = false }: { solida?: boolean }) {
  const { scrollY, scrollYProgress } = useScroll();
  const progreso = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [bajado, setBajado] = useState(solida);
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => setBajado(solida || y > window.innerHeight * 0.7));

  useEffect(() => {
    if (!abierto) return;
    document.body.style.overflow = "hidden";
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-marfil">
      <div
        className={`transition-[background-color,padding] duration-500 ease-salida ${
          bajado && !abierto ? "bg-petroleo py-2" : "bg-transparent py-4 lg:py-6"
        }`}
      >
        <div className="marco flex items-center justify-between gap-6">
          <Link href="/" aria-label="Antawa, ir al inicio" className="relative z-10 block py-2">
            <Logo className={`w-auto transition-[height] duration-500 ease-salida ${bajado ? "h-7" : "h-9 lg:h-11"}`} />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex gap-8 text-[0.95rem] font-medium">
              {navegacion.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="relative block py-3 after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-right after:scale-x-0 after:bg-cobre-claro after:transition-transform after:duration-500 after:ease-salida hover:after:origin-left hover:after:scale-x-100"
                  >
                    {n.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2">
            <Link href="/#reservar" onClick={() => setAbierto(false)} className="boton min-h-11! px-6! py-2!">
              Reservar
            </Link>
            <button
              ref={boton}
              type="button"
              onClick={() => setAbierto((v) => !v)}
              aria-expanded={abierto}
              aria-controls="menu-movil"
              aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
              className="grid size-12 place-items-center lg:hidden"
            >
              {abierto ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>
      <m.div
        aria-hidden="true"
        style={{ scaleX: progreso }}
        className={`h-0.5 origin-left bg-cobre transition-opacity duration-500 ${bajado ? "opacity-100" : "opacity-0"}`}
      />

      <AnimatePresence>
        {abierto && (
          <m.nav
            id="menu-movil"
            aria-label="Menú"
            initial={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }}
            animate={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
            exit={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.18, 1] }}
            className="fixed inset-0 flex h-dvh flex-col justify-between overflow-y-auto bg-petroleo px-5 pt-28 pb-8 lg:hidden"
          >
            <ul className="font-display text-[2.6rem] leading-none font-medium">
              {navegacion.map((n, i) => (
                <li key={n.href} className="overflow-hidden">
                  <m.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.18 + i * 0.045, duration: 0.6, ease: [0.2, 0.75, 0.2, 1] }}
                  >
                    <Link href={n.href} onClick={() => setAbierto(false)} className="block py-2.5">
                      {n.etiqueta}
                    </Link>
                  </m.div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col items-start text-arena">
              <a className="py-2" href={whatsappUrl("Hola, quisiera hacer una consulta sobre Antawa.")} target="_blank" rel="noopener">
                WhatsApp {site.telefono.visible}
              </a>
              <a className="py-2" href={`mailto:${site.correo}`}>
                {site.correo}
              </a>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
