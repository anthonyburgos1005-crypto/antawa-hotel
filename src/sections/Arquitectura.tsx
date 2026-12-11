import Image from "next/image";
import { Telon, Titulo } from "@/components/Aparece";
import { Parallax } from "@/components/Parallax";
import { fotos } from "@/data/fotos";

export function Arquitectura() {
  return (
    <section id="arquitectura" className="overflow-hidden bg-petroleo pt-24 text-marfil lg:pt-40">
      <div className="marco">
        <div className="grid gap-x-10 lg:grid-cols-12">
          <Titulo
            lineas={["Diseñado para", "permanecer en", "la memoria."]}
            className="titulo relative z-10 lg:col-span-9 lg:col-start-1 lg:row-start-1 lg:self-end lg:pb-16"
          />
          <div className="mt-12 ml-auto w-3/5 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:mt-0 lg:w-full">
            <Telon>
              <Image
                src={fotos.tripleCloset}
                alt="Clóset abierto de madera junto a la cortina gris"
                placeholder="blur"
                sizes="(min-width:1024px) 30vw, 60vw"
                className="aspect-[3/4] w-full object-cover"
              />
            </Telon>
          </div>
        </div>

        <div className="mt-10 grid gap-y-10 lg:mt-0 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-6 lg:-mt-10">
            <Telon>
              <Image
                src={fotos.estandarAmbiente}
                alt="Escritorio y panel de madera junto a la ventana de la habitación Estándar"
                placeholder="blur"
                sizes="(min-width:1024px) 46vw, 92vw"
                className="aspect-[4/5] w-full object-cover"
              />
            </Telon>
          </div>
          <div className="max-w-[38ch] lg:col-span-4 lg:col-start-8 lg:self-center">
            <h3 className="titulo-2">Madera de pared a pared</h3>
            <p className="mt-4 text-arena">
              El mismo panel recorre la cabecera, sostiene el televisor y se convierte en escritorio y clóset. Una sola
              veta ordena toda la habitación.
            </p>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-12 items-end gap-x-4 gap-y-12 lg:mt-32 lg:gap-x-10">
          <div className="col-span-12 max-w-[38ch] lg:col-span-4 lg:self-center">
            <h3 className="titulo-2">Tejidos de los Andes</h3>
            <p className="mt-4 text-arena">
              Franjas fucsia, naranja y azul sobre sábanas blancas. El color del sur del Perú entra en la habitación por
              la cama.
            </p>
          </div>
          <Parallax fuerza={30} className="col-span-7 lg:col-span-5">
            <Image
              src={fotos.texturaFranjas}
              alt="Detalle del tejido de franjas de la habitación Doble"
              placeholder="blur"
              sizes="(min-width:1024px) 38vw, 55vw"
              className="aspect-square w-full object-cover"
            />
          </Parallax>
          <Parallax fuerza={70} className="col-span-5 lg:col-span-3">
            <Image
              src={fotos.texturaNaranja}
              alt="Detalle del tejido naranja de la habitación Estándar"
              placeholder="blur"
              sizes="(min-width:1024px) 22vw, 40vw"
              className="aspect-[3/4] w-full object-cover"
            />
          </Parallax>
        </div>
      </div>

      <div className="relative mt-24 lg:mt-36">
        <Telon>
          <Image
            src={fotos.luz}
            alt="La sombra de la ventana dibujada sobre las sábanas"
            placeholder="blur"
            sizes="100vw"
            className="aspect-[4/3] w-full object-cover lg:aspect-[21/9]"
          />
        </Telon>
        <div className="marco absolute inset-x-0 bottom-0">
          <p className="frase w-fit max-w-[16ch] bg-petroleo px-7 py-6 lg:max-w-[24ch] lg:px-12 lg:pt-10 lg:pb-12">
            Por la tarde, la ventana dibuja sobre la cama.
          </p>
        </div>
      </div>
    </section>
  );
}
