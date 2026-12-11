"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { whatsappUrl } from "@/config/site";

/** Acceso permanente a la reserva en el teléfono. Se oculta sobre el formulario. */
export function BarraMovil() {
  const { scrollY } = useScroll();
  const [bajado, setBajado] = useState(false);
  const [enReserva, setEnReserva] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setBajado(y > window.innerHeight * 0.8));

  useEffect(() => {
    const el = document.getElementById("reservar");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setEnReserva(e.isIntersecting || e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const visible = bajado && !enReserva;
  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 bg-petroleo pb-[env(safe-area-inset-bottom)] text-marfil transition-transform duration-500 ease-salida lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href={whatsappUrl("Hola, quisiera hacer una consulta sobre Antawa.")}
        target="_blank"
        rel="noopener"
        className="grid min-h-14 place-items-center font-semibold"
      >
        WhatsApp
      </a>
      <a href="#reservar" className="grid min-h-14 place-items-center bg-cobre font-semibold text-petroleo">
        Ver disponibilidad
      </a>
    </div>
  );
}
