"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Titulo } from "@/components/Aparece";
import { useConsulta } from "@/components/Proveedores";
import { site, whatsappUrl } from "@/config/site";
import { habitaciones } from "@/data/habitaciones";

type Datos = {
  llegada: string;
  salida: string;
  huespedes: string;
  habitacion: string;
  nombre: string;
  correo: string;
  telefono: string;
};
type Errores = Partial<Record<keyof Datos, string>>;

const aIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const masUno = (iso: string) => {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + 1);
  return aIso(d);
};
const legible = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" });

function validar(d: Datos, hoy: string): Errores {
  const e: Errores = {};
  if (!d.llegada) e.llegada = "Elige la fecha de llegada.";
  else if (hoy && d.llegada < hoy) e.llegada = "La llegada no puede ser anterior a hoy.";
  if (!d.salida) e.salida = "Elige la fecha de salida.";
  else if (d.llegada && d.salida <= d.llegada) e.salida = "La salida debe ser después de la llegada.";
  if (d.nombre.trim().length < 2) e.nombre = "Escribe tu nombre.";
  if (!/^\S+@\S+\.\S{2,}$/.test(d.correo.trim())) e.correo = "Revisa el correo: falta algo, como nombre@correo.com.";
  if (d.telefono.replace(/\D/g, "").length < 7) e.telefono = "Escribe un teléfono de al menos 7 dígitos.";
  return e;
}

function mensaje(d: Datos) {
  const h = habitaciones.find((x) => x.id === d.habitacion);
  return [
    `Hola, quisiera consultar disponibilidad en ${site.nombreCompleto}.`,
    "",
    `Llegada: ${legible(d.llegada)}`,
    `Salida: ${legible(d.salida)}`,
    `Huéspedes: ${d.huespedes}`,
    `Habitación: ${h?.nombre ?? "Sin preferencia"}`,
    "",
    `Nombre: ${d.nombre.trim()}`,
    `Correo: ${d.correo.trim()}`,
    `Teléfono: ${d.telefono.trim()}`,
  ].join("\n");
}

function Campo({ id, etiqueta, error, children }: { id: string; etiqueta: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {etiqueta}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-[#8a2410]">
          {error}
        </p>
      )}
    </div>
  );
}

export function Reserva() {
  const { habitacion, elegir } = useConsulta();
  const [hoy, setHoy] = useState("");
  const [errores, setErrores] = useState<Errores>({});
  const [enviado, setEnviado] = useState(false);
  const [d, setD] = useState({ llegada: "", salida: "", huespedes: "2", nombre: "", correo: "", telefono: "" });
  const datos: Datos = { ...d, habitacion };

  // La fecha de hoy depende del visitante, así que se fija en el navegador.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setHoy(aIso(new Date())), []);

  const cambiar = (k: keyof typeof d) => (e: { target: { value: string } }) => {
    setD((v) => ({ ...v, [k]: e.target.value }));
    setErrores((v) => ({ ...v, [k]: undefined }));
    setEnviado(false);
  };

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const canal = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const err = validar(datos, hoy);
    setErrores(err);
    const primero = (Object.keys(datos) as (keyof Datos)[]).find((k) => err[k]);
    if (primero) {
      document.getElementById(`r-${primero}`)?.focus();
      return;
    }
    const texto = mensaje(datos);
    if (canal === "correo") {
      window.location.href = `mailto:${site.correo}?subject=${encodeURIComponent("Consulta de disponibilidad")}&body=${encodeURIComponent(texto)}`;
    } else {
      window.open(whatsappUrl(texto), "_blank", "noopener");
    }
    setEnviado(true);
  };

  const attrs = (k: keyof Datos) => ({
    id: `r-${k}`,
    name: k,
    "aria-invalid": Boolean(errores[k]),
    "aria-describedby": errores[k] ? `r-${k}-error` : undefined,
    className: "campo",
  });

  return (
    <section id="reservar" className="bg-arena py-24 lg:py-36">
      <div className="marco grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Titulo lineas={["Reserva", "tu estancia"]} className="titulo text-[clamp(2.6rem,4.2vw,4.5rem)]!" />
          <p className="mt-8 max-w-[38ch] text-lg">
            Cuéntanos tus fechas. Tu consulta se abre en WhatsApp lista para enviar y el hotel te responde con
            disponibilidad y tarifa.
          </p>
          <p className="mt-4 max-w-[38ch]">La reserva queda confirmada solo cuando el hotel te lo indica.</p>
        </div>

        <form noValidate onSubmit={enviar} className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-7 lg:pt-4">
          <Campo id="r-llegada" etiqueta="Llegada" error={errores.llegada}>
            <input
              {...attrs("llegada")}
              type="date"
              min={hoy || undefined}
              value={d.llegada}
              onChange={cambiar("llegada")}
              required
            />
          </Campo>
          <Campo id="r-salida" etiqueta="Salida" error={errores.salida}>
            <input
              {...attrs("salida")}
              type="date"
              min={d.llegada ? masUno(d.llegada) : hoy || undefined}
              value={d.salida}
              onChange={cambiar("salida")}
              required
            />
          </Campo>
          <Campo id="r-huespedes" etiqueta="Huéspedes">
            <select {...attrs("huespedes")} value={d.huespedes} onChange={cambiar("huespedes")}>
              {["1", "2", "3", "4", "5", "6 o más"].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </Campo>
          <Campo id="r-habitacion" etiqueta="Habitación">
            <select {...attrs("habitacion")} value={habitacion} onChange={(e) => elegir(e.target.value)}>
              <option value="">Sin preferencia</option>
              {habitaciones.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.nombreCorto}
                </option>
              ))}
            </select>
          </Campo>
          <div className="sm:col-span-2">
            <Campo id="r-nombre" etiqueta="Nombre" error={errores.nombre}>
              <input {...attrs("nombre")} autoComplete="name" value={d.nombre} onChange={cambiar("nombre")} required />
            </Campo>
          </div>
          <Campo id="r-correo" etiqueta="Correo electrónico" error={errores.correo}>
            <input
              {...attrs("correo")}
              type="email"
              inputMode="email"
              autoComplete="email"
              value={d.correo}
              onChange={cambiar("correo")}
              required
            />
          </Campo>
          <Campo id="r-telefono" etiqueta="Teléfono" error={errores.telefono}>
            <input
              {...attrs("telefono")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={d.telefono}
              onChange={cambiar("telefono")}
              required
            />
          </Campo>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 sm:col-span-2">
            <button type="submit" value="whatsapp" className="boton boton-oscuro max-sm:w-full">
              Consultar disponibilidad
            </button>
            <button type="submit" value="correo" className="enlace">
              Enviar por correo
            </button>
          </div>
          <p role="status" className="min-h-7 max-w-[52ch] sm:col-span-2">
            {enviado && "Tu consulta está lista para enviar. Si no se abrió la aplicación, escríbenos al " + site.telefono.visible + "."}
          </p>
        </form>
      </div>
    </section>
  );
}
