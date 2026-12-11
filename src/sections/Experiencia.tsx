import Image from "next/image";
import { Telon, Titulo } from "@/components/Aparece";
import { Parallax } from "@/components/Parallax";
import { atributos } from "@/data/contenido";

/** Cada foto con su propia proporción y lugar en la retícula. */
const lugar: Record<string, { caja: string; ratio: string; sizes: string; fuerza: number }> = {
  arquitectura: { caja: "lg:col-span-7", ratio: "aspect-[4/3]", sizes: "(min-width:1024px) 56vw, 92vw", fuerza: 20 },
  descanso: { caja: "lg:col-span-4 lg:col-start-9 lg:mt-40", ratio: "aspect-[3/4]", sizes: "(min-width:1024px) 32vw, 92vw", fuerza: 60 },
  gastronomia: { caja: "lg:col-span-4 lg:col-start-2 lg:-mt-16", ratio: "aspect-[4/5]", sizes: "(min-width:1024px) 32vw, 92vw", fuerza: 50 },
  experiencias: { caja: "lg:col-span-6 lg:col-start-7 lg:mt-24", ratio: "aspect-[3/2]", sizes: "(min-width:1024px) 48vw, 92vw", fuerza: 15 },
  naturaleza: { caja: "lg:col-span-12 lg:mt-12", ratio: "aspect-[4/3] lg:aspect-[21/9]", sizes: "92vw", fuerza: 0 },
};

export function Experiencia() {
  return (
    <section className="overflow-hidden bg-petroleo-2 py-24 text-marfil lg:py-36">
      <div className="marco">
        <Titulo lineas={["La experiencia", "Antawa"]} />
        <div className="mt-14 grid gap-x-10 gap-y-6 lg:mt-24 lg:grid-cols-12 lg:items-start lg:gap-y-20">
          {atributos.map((a) => {
            const l = lugar[a.id];
            return (
              <Parallax key={a.id} fuerza={l.fuerza} className={l.caja}>
                <Telon>
                  <a href={a.href} className={`revela relative block overflow-hidden ${l.ratio}`}>
                    <Image
                      src={a.foto}
                      alt={a.alt}
                      fill
                      placeholder="blur"
                      sizes={l.sizes}
                      className={`revela-foto object-cover ${a.id === "naturaleza" ? "object-[50%_72%]" : ""}`}
                    />
                    <span className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_29_34/0.9),rgb(8_29_34/0.35)_38%,transparent_65%)]" />
                    <span className="absolute inset-x-0 bottom-0 p-5 lg:p-8">
                      <span className="titulo-2 block">{a.titulo}</span>
                      <span className="revela-texto">
                        <span className="overflow-hidden">
                          <span className="block max-w-[40ch] pt-2 text-arena">{a.texto}</span>
                        </span>
                      </span>
                    </span>
                  </a>
                </Telon>
              </Parallax>
            );
          })}
        </div>
      </div>
    </section>
  );
}
