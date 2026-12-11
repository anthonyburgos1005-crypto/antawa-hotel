import Image from "next/image";
import { Telon, Titulo } from "@/components/Aparece";
import { site, whatsappUrl } from "@/config/site";
import { fotos } from "@/data/fotos";

export function Gastronomia() {
  return (
    <section id="gastronomia" className="bg-arena py-24 lg:py-36">
      <div className="marco grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Titulo
            lineas={["El placer también", "está en los", "detalles."]}
            className="titulo text-[clamp(2.3rem,6vw,6rem)]!"
          />
          <p className="mt-8 max-w-[50ch] text-lg lg:ml-[25%]">
            El día empieza en el comedor, con jugo, café y fruta cortada. Después vienen los crepes, los dulces, los
            huevos y, para quien sale con hambre, un plato caliente.
          </p>
        </div>
        <div className="lg:col-span-3 lg:col-start-10 lg:pt-3">
          <dl className="grid grid-cols-2 gap-5 lg:grid-cols-1">
            <div>
              <dt className="text-sm text-petroleo/80">Servicio</dt>
              <dd className="font-semibold">Desayuno</dd>
            </div>
            <div>
              <dt className="text-sm text-petroleo/80">Lugar</dt>
              <dd className="font-semibold">{site.desayuno.lugar}</dd>
            </div>
            <div>
              <dt className="text-sm text-petroleo/80">Horario</dt>
              <dd className="font-semibold">{site.desayuno.horario ?? "Consulta con recepción"}</dd>
            </div>
          </dl>
          <a
            href={whatsappUrl("Hola, quisiera información sobre el desayuno en Antawa.")}
            target="_blank"
            rel="noopener"
            className="boton boton-oscuro mt-8"
          >
            Consultar el desayuno
          </a>
        </div>
      </div>
      <div className="mt-14 grid gap-3 lg:mt-24 lg:mr-[4.5vw] lg:grid-cols-12 lg:gap-6">
        <Telon className="lg:col-span-9">
          <Image
            src={fotos.desayunoMesa}
            alt="Desayuno servido: jugo, crepes con mermelada, alfajores y fruta fresca"
            placeholder="blur"
            sizes="(min-width:1024px) 72vw, 100vw"
            className="aspect-[4/3] w-full object-cover lg:aspect-[21/10]"
          />
        </Telon>
        <Telon className="ml-auto w-2/3 lg:col-span-3 lg:w-full lg:self-end">
          <Image
            src={fotos.desayunoFruta}
            alt="Plato de papaya, piña y plátano junto a una taza"
            placeholder="blur"
            sizes="(min-width:1024px) 24vw, 66vw"
            className="aspect-[4/5] w-full object-cover"
          />
        </Telon>
      </div>
    </section>
  );
}
