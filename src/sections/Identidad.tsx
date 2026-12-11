import Image from "next/image";
import { Telon, Titulo } from "@/components/Aparece";
import { fotos } from "@/data/fotos";

export function Identidad() {
  return (
    <section id="hotel" className="relative bg-marfil pt-20 pb-24 lg:pt-0 lg:pb-40">
      <div className="marco grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
        <div className="relative z-10 lg:col-span-5 lg:-mt-24">
          <Telon>
            <Image
              src={fotos.ejecutivaCama}
              alt="El sol de la tarde cruza la cama de la habitación Ejecutiva"
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </Telon>
        </div>
        <div className="lg:col-span-7 lg:pt-32 lg:pl-8">
          <Titulo lineas={["Más que una", "estancia."]} />
          <p className="mt-8 max-w-[46ch] text-lg lg:mt-10 lg:ml-[16%]">
            En Antawa creemos que la verdadera hospitalidad se encuentra en los detalles. En los espacios que inspiran,
            en la tranquilidad que se disfruta y en las experiencias que permanecen.
          </p>
        </div>
      </div>
      <div className="marco mt-20 lg:mt-32">
        <div className="greca max-w-[26.4rem]" aria-hidden="true" />
        <p className="frase mt-8 max-w-[30ch] lg:max-w-[34ch]">
          Nuestro nombre, inspirado en el cobre («anta») y el bienestar, refleja nuestra misión: un servicio de calidad
          en un entorno que honra la riqueza cultural de Moquegua.
        </p>
      </div>
    </section>
  );
}
