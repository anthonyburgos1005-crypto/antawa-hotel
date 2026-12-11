/**
 * DATOS DEL HOTEL: edita aquí y cambia en toda la web.
 * Un valor `null` significa "sin confirmar": la web no inventa nada y
 * muestra una invitación a consultar.
 */
export const site = {
  nombre: "ANTAWA",
  nombreCompleto: "Antawa Lifestyle Hotel",
  /** Dirección pública de la web. GitHub Pages la define sola al publicar. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://antawahotel.com",
  frase: "Un lugar para sentir, descubrir y permanecer.",
  descripcion:
    "Antawa Lifestyle Hotel en Moquegua, Perú. Habitaciones estándar, ejecutiva, doble y triple en Calle Libertad N° 485. Consulta disponibilidad por WhatsApp.",
  direccion: {
    calle: "Calle Libertad N° 485",
    ciudad: "Moquegua",
    pais: "Perú",
  },
  telefono: { visible: "+51 910 681 810", enlace: "+51910681810" },
  /** Número con código de país, sin signos. Aquí llegan las consultas. */
  whatsapp: "51910681810",
  correo: "reservas@antawahotel.com",
  redes: [{ nombre: "Facebook", url: "https://www.facebook.com/antawahotel/" }],
  desayuno: {
    /** Ejemplo: "De 6:30 a 10:00 a. m." */
    horario: null as string | null,
    lugar: "Comedor del hotel",
  },
} as const;

const destino = encodeURIComponent(
  `Antawa Hotel, ${site.direccion.calle}, ${site.direccion.ciudad}, ${site.direccion.pais}`,
);

export const mapa = {
  embed: `https://www.google.com/maps?q=${destino}&z=16&output=embed`,
  comoLlegar: `https://www.google.com/maps/dir/?api=1&destination=${destino}`,
};

export const whatsappUrl = (mensaje: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const navegacion = [
  { etiqueta: "El hotel", href: "/#hotel" },
  { etiqueta: "Habitaciones", href: "/#habitaciones" },
  { etiqueta: "Gastronomía", href: "/#gastronomia" },
  { etiqueta: "Moquegua", href: "/#moquegua" },
  { etiqueta: "Galería", href: "/#galeria" },
  { etiqueta: "Ubicación", href: "/#ubicacion" },
] as const;
