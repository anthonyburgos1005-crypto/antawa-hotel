import type { Metadata } from "next";
import { Cabecera } from "@/components/Cabecera";
import { site } from "@/config/site";
import { Pie } from "@/sections/Pie";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Cómo se usan tus datos cuando consultas disponibilidad en ${site.nombreCompleto}.`,
  alternates: { canonical: `${site.url}/privacidad` },
};

export default function Privacidad() {
  return (
    <>
      <Cabecera solida />
      <main className="marco pt-36 pb-28 lg:pt-48">
        <h1 className="titulo text-[clamp(2.4rem,6vw,5.5rem)]!">Privacidad</h1>
        <div className="mt-12 max-w-[64ch] space-y-10 text-lg">
          <section>
            <h2 className="titulo-2">Qué pasa con el formulario de reserva</h2>
            <p className="mt-3">
              Esta web no guarda lo que escribes. Al enviar tu consulta, el navegador prepara un mensaje con tus fechas,
              nombre, correo y teléfono, y lo abre en WhatsApp o en tu programa de correo. Solo llega al hotel si tú lo
              envías.
            </p>
          </section>
          <section>
            <h2 className="titulo-2">Para qué se usan esos datos</h2>
            <p className="mt-3">Para responder tu consulta y, si decides reservar, coordinar tu estancia.</p>
          </section>
          <section>
            <h2 className="titulo-2">Servicios de terceros</h2>
            <p className="mt-3">
              El mapa es de Google Maps y los mensajes viajan por WhatsApp. Cada servicio aplica su propia política de
              privacidad.
            </p>
          </section>
          <section>
            <h2 className="titulo-2">Tus derechos</h2>
            <p className="mt-3">
              Puedes pedir acceso, corrección o eliminación de los datos que enviaste al hotel escribiendo a{" "}
              <a className="underline underline-offset-4" href={`mailto:${site.correo}`}>
                {site.correo}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Pie />
    </>
  );
}
