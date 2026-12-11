import { BarraMovil } from "@/components/BarraMovil";
import { Cabecera } from "@/components/Cabecera";
import { site } from "@/config/site";
import { habitaciones } from "@/data/habitaciones";
import { Arquitectura } from "@/sections/Arquitectura";
import { Experiencia } from "@/sections/Experiencia";
import { Galeria } from "@/sections/Galeria";
import { Gastronomia } from "@/sections/Gastronomia";
import { Habitaciones } from "@/sections/Habitaciones";
import { Identidad } from "@/sections/Identidad";
import { Moquegua } from "@/sections/Moquegua";
import { Pie } from "@/sections/Pie";
import { Portada } from "@/sections/Portada";
import { Reserva } from "@/sections/Reserva";
import { Ubicacion } from "@/sections/Ubicacion";

const datosEstructurados = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: site.nombreCompleto,
  url: site.url,
  image: `${site.url}/opengraph-image.jpg`,
  telephone: site.telefono.enlace,
  email: site.correo,
  sameAs: site.redes.map((r) => r.url),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.direccion.calle,
    addressLocality: site.direccion.ciudad,
    addressCountry: "PE",
  },
  containsPlace: habitaciones.map((h) => ({ "@type": "HotelRoom", name: h.nombre, description: h.descripcion })),
};

export default function Inicio() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }} />
      <a href="#hotel" className="sr-only z-[60] bg-cobre px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Saltar al contenido
      </a>
      <Cabecera />
      <main>
        <Portada />
        <Identidad />
        <Experiencia />
        <Habitaciones />
        <Arquitectura />
        <Gastronomia />
        <Moquegua />
        <Galeria />
        <Ubicacion />
        <Reserva />
      </main>
      <Pie />
      <BarraMovil />
    </>
  );
}
