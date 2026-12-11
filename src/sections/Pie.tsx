import Link from "next/link";
import { Logo } from "@/components/Logo";
import { navegacion, site, whatsappUrl } from "@/config/site";
import { creditos } from "@/data/contenido";

export function Pie() {
  return (
    <footer className="overflow-hidden bg-petroleo pb-24 text-marfil lg:pb-10">
      <div className="marco pt-20 lg:pt-28">
        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo conLema className="w-56" />
            <p className="titulo-2 mt-8 max-w-[18ch] text-arena">{site.frase}</p>
          </div>
          <nav aria-label="Pie de página" className="lg:col-span-3">
            <ul>
              {navegacion.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-block py-1.5 transition-colors hover:text-cobre-claro">
                    {n.etiqueta}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#reservar" className="inline-block py-1.5 transition-colors hover:text-cobre-claro">
                  Reservar
                </Link>
              </li>
            </ul>
          </nav>
          <div className="lg:col-span-4">
            <p>
              {site.direccion.calle}
              <br />
              {site.direccion.ciudad}, {site.direccion.pais}
            </p>
            <ul className="mt-4">
              <li>
                <a href={whatsappUrl("Hola, quisiera hacer una consulta sobre Antawa.")} target="_blank" rel="noopener" className="inline-block py-1.5 transition-colors hover:text-cobre-claro">
                  WhatsApp {site.telefono.visible}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.correo}`} className="inline-block py-1.5 transition-colors hover:text-cobre-claro">
                  {site.correo}
                </a>
              </li>
              {site.redes.map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noopener" className="inline-block py-1.5 transition-colors hover:text-cobre-claro">
                    {r.nombre}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="greca mt-20 lg:mt-28" aria-hidden="true" />
        <p aria-label="Antawa. Stay different." className="titulo mt-8 text-[clamp(2.9rem,13.2vw,14.5rem)]! leading-[0.86]!">
          <span className="block" aria-hidden="true">Antawa.</span>
          <span className="block text-right text-cobre-claro" aria-hidden="true">Stay different.</span>
        </p>

        <div className="mt-14 flex flex-col gap-4 text-sm text-arena lg:flex-row lg:items-start lg:justify-between">
          <p>
            © {new Date().getFullYear()} {site.nombreCompleto}. Todos los derechos reservados.
          </p>
          <Link href="/privacidad" className="underline underline-offset-4 hover:text-marfil">
            Política de privacidad
          </Link>
          <details className="max-w-xl">
            <summary className="cursor-pointer underline underline-offset-4 hover:text-marfil">Créditos de las fotos de Moquegua</summary>
            <ul className="mt-3 space-y-1.5">
              {creditos.map((c) => (
                <li key={c.url}>
                  <a href={c.url} target="_blank" rel="noopener" className="underline">
                    {c.obra}
                  </a>
                  , de {c.autor},{" "}
                  <a href={c.licenciaUrl} target="_blank" rel="license noopener" className="underline">
                    {c.licencia}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2">Se ajustaron el color y el encuadre. Las versiones ajustadas conservan la misma licencia.</p>
          </details>
        </div>
      </div>
    </footer>
  );
}
