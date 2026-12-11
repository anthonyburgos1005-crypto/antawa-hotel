import Image from "next/image";
import { Palabra } from "@/components/Logo";
import { fotos } from "@/data/fotos";
import { FondoPortada } from "./FondoPortada";

const lineas = ["Un lugar para sentir,", "descubrir y permanecer."];

export function Portada() {
  return (
    <section className="relative flex h-svh min-h-[38rem] flex-col justify-end overflow-hidden bg-petroleo text-marfil">
      <div className="hero-ventana absolute inset-0">
        <FondoPortada>
          <Image
            src={fotos.cerroBaul}
            alt="Cerro Baúl al atardecer, la meseta de roca que domina el valle de Moquegua"
            fill
            preload
            fetchPriority="high"
            quality={85}
            sizes="(max-aspect-ratio: 4/3) 135vh, 100vw"
            className="hero-foto object-cover object-[32%_0%] md:object-[50%_12%]"
          />
        </FondoPortada>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_29_34/0.94)_0%,rgb(8_29_34/0.62)_32%,transparent_62%)]" />
      </div>

      <div className="hero-marca pointer-events-none absolute inset-x-0 top-[53.5%] grid place-items-center">
        <Palabra className="w-[min(62vw,34rem)]" />
      </div>

      <div className="marco relative pb-10 lg:pb-14">
        <h1 aria-label={lineas.join(" ")} className="titulo text-[clamp(2.75rem,min(6.3vw,13svh),7.25rem)]!">
          {lineas.map((l, i) => (
            <span key={l} className="hero-linea block overflow-hidden pt-[0.08em] pb-[0.04em]" aria-hidden="true">
              <span style={{ "--i": i } as React.CSSProperties}>{l}</span>
            </span>
          ))}
        </h1>
        <div className="hero-aparece mt-7 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[34ch] text-lg leading-relaxed text-arena">
            Una experiencia de hospitalidad donde cada detalle tiene un propósito.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#hotel" className="boton">
              Descubrir Antawa
            </a>
            <a href="#reservar" className="enlace">
              Reservar estancia
            </a>
          </div>
          <div className="hidden items-end gap-5 text-sm text-arena lg:flex">
            <span>Cerro Baúl, Moquegua</span>
            <span className="relative block h-14 w-px bg-marfil/25" aria-hidden="true">
              <span className="cae absolute inset-0 bg-cobre-claro" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
