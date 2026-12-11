import { Titulo } from "@/components/Aparece";
import { mapa, site, whatsappUrl } from "@/config/site";

export function Ubicacion() {
  return (
    <section id="ubicacion" className="bg-petroleo-2 text-marfil">
      <div className="grid lg:grid-cols-2">
        <div className="px-5 py-24 lg:py-36 lg:pr-12 lg:pl-[max(4.5vw,calc((100vw-100rem)/2+5rem))]">
          <Titulo lineas={["En el centro", "de Moquegua"]} className="titulo text-[clamp(2.4rem,5.2vw,5.25rem)]!" />
          <address className="mt-10 grid gap-x-8 gap-y-7 not-italic sm:grid-cols-2">
            <div className="sm:col-span-2">
              <span className="text-sm text-arena">Dirección</span>
              <p className="titulo-2 mt-1">
                {site.direccion.calle}
                <br />
                {site.direccion.ciudad}, {site.direccion.pais}
              </p>
            </div>
            <div>
              <span className="text-sm text-arena">Teléfono y WhatsApp</span>
              <p>
                <a className="enlace" href={`tel:${site.telefono.enlace}`}>
                  {site.telefono.visible}
                </a>
              </p>
            </div>
            <div>
              <span className="text-sm text-arena">Correo</span>
              <p>
                <a className="enlace break-all" href={`mailto:${site.correo}`}>
                  {site.correo}
                </a>
              </p>
            </div>
          </address>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={mapa.comoLlegar} target="_blank" rel="noopener" className="boton">
              Cómo llegar
            </a>
            <a
              href={whatsappUrl("Hola, quisiera hacer una consulta sobre Antawa.")}
              target="_blank"
              rel="noopener"
              className="enlace"
            >
              Escribir por WhatsApp
            </a>
            <a href="#reservar" className="enlace">
              Consultar disponibilidad
            </a>
          </div>
        </div>
        <iframe
          src={mapa.embed}
          title={`Mapa: ${site.direccion.calle}, ${site.direccion.ciudad}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-[26rem] w-full border-0 bg-laguna lg:h-full"
        />
      </div>
    </section>
  );
}
