import type { StaticImageData } from "next/image";
import { fotos } from "./fotos";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type Punto = {
  /** Posición sobre la foto principal, en porcentaje. */
  x: number;
  y: number;
  titulo: string;
  texto: string;
};

export type Foto = { src: StaticImageData; alt: string };

export type Habitacion = {
  id: string;
  nombre: string;
  nombreCorto: string;
  descripcion: string;
  camas: string;
  /** Dato referencial según las camas de la foto. Confirmar con el hotel. */
  capacidad: string;
  /** Ejemplo: "Desde S/ 000 por noche". `null` muestra "Tarifa a consultar". */
  precio: string | null;
  servicios: string[];
  puntos: Punto[];
  /** La primera es la principal (proporción 4:5). */
  fotos: Foto[];
  video?: string;
};

/**
 * Servicios: solo lo que se ve en las fotos y videos entregados por el hotel.
 */
export const habitaciones: Habitacion[] = [
  {
    id: "estandar",
    nombre: "Habitación Estándar",
    nombreCorto: "Estándar",
    descripcion:
      "Madera clara de pared a pared, sábanas blancas y un camino de cama tejido en naranja. Para llegar, dejar la maleta y descansar.",
    camas: "1 cama para dos",
    capacidad: "2 personas",
    precio: null,
    servicios: [
      "Televisor de pantalla plana",
      "Escritorio con silla",
      "Frigobar",
      "Clóset abierto",
      "Teléfono",
      "Baño privado con tina y ducha",
      "Toallas",
    ],
    puntos: [
      { x: 47, y: 19, titulo: "Cuadro de los árboles", texto: "Preside la cabecera, con el mismo naranja del tejido." },
      { x: 68, y: 37, titulo: "Cabecera de madera", texto: "Recorre toda la pared, con enchufes a mano." },
      { x: 30, y: 74, titulo: "Camino de cama tejido", texto: "Franjas de color sobre sábanas blancas." },
      { x: 89, y: 72, titulo: "Mesa de noche", texto: "Con cajón y repisa, una a cada lado." },
    ],
    fotos: [
      { src: fotos.estandarCama, alt: "Cama de la habitación Estándar con camino tejido naranja y cabecera de madera" },
      { src: fotos.estandarDetalle, alt: "La cama vista desde el pie, junto a la ventana con cortinas" },
      { src: fotos.estandarEscritorio, alt: "Escritorio de madera con silla negra bajo el televisor" },
      { src: fotos.estandarCloset, alt: "Clóset abierto de madera con colgadores y frigobar" },
      { src: fotos.estandarBano, alt: "Baño con toallas dobladas, espejo y mampara de vidrio" },
    ],
    video: base + "/video/estandar.mp4",
  },
  {
    id: "ejecutiva",
    nombre: "Habitación Ejecutiva",
    nombreCorto: "Ejecutiva",
    descripcion:
      "Cojines y manta en tono cobre, una mesa para trabajar y la luz de la ventana cruzando la cama.",
    camas: "1 cama para dos",
    capacidad: "2 personas",
    precio: null,
    servicios: [
      "Televisor de pantalla plana",
      "Escritorio con silla de oficina",
      "Frigobar",
      "Clóset abierto",
      "Espejo de cuerpo entero",
      "Teléfono",
      "Baño privado con tina y ducha",
      "Toallas",
    ],
    puntos: [
      { x: 22, y: 34, titulo: "Clóset abierto", texto: "Repisas, barra con colgadores y todo a la vista." },
      { x: 20, y: 58, titulo: "Frigobar", texto: "Integrado en el mueble del clóset." },
      { x: 76, y: 20, titulo: "Cuadro del árbol dorado", texto: "Ocres y dorados sobre la cabecera." },
      { x: 62, y: 72, titulo: "Manta color cobre", texto: "A juego con los dos cojines." },
    ],
    fotos: [
      { src: fotos.ejecutivaCama, alt: "Cama de la habitación Ejecutiva con manta y cojines cobre, iluminada por el sol" },
      { src: fotos.ejecutivaVista, alt: "Vista frontal de la cama con cabecera de madera y cuadro de árbol dorado" },
      { src: fotos.ejecutivaEscritorio, alt: "Escritorio con silla de oficina y girasoles junto a la ventana" },
      { src: fotos.ejecutivaBano, alt: "Baño con ducha, tina y toallas blancas" },
    ],
    video: base + "/video/ejecutiva.mp4",
  },
  {
    id: "doble",
    nombre: "Habitación Doble",
    nombreCorto: "Doble",
    descripcion:
      "Dos camas separadas y dos caminos tejidos en fucsia, azul y naranja. Para viajar con alguien y dormir cada quien a su aire.",
    camas: "2 camas",
    capacidad: "2 personas",
    precio: null,
    servicios: [
      "Televisor de pantalla plana",
      "Escritorio",
      "Frigobar",
      "Clóset abierto",
      "Espejo de cuerpo entero",
      "Teléfono",
      "Baño privado con tina y ducha",
      "Toallas",
    ],
    puntos: [
      { x: 42, y: 72, titulo: "Tejido de franjas", texto: "Fucsia, azul y naranja, en las dos camas." },
      { x: 35, y: 30, titulo: "Cuadro de la cascada", texto: "Un paisaje de montaña sobre la cabecera." },
      { x: 78, y: 42, titulo: "Cortinas de piso a techo", texto: "Para bajar la luz cuando quieras dormir." },
      { x: 33, y: 62, titulo: "Teléfono", texto: "En la mesa que comparten las dos camas." },
    ],
    fotos: [
      { src: fotos.dobleCamas, alt: "Habitación Doble con dos camas y caminos tejidos de franjas de colores" },
      { src: fotos.dobleCloset, alt: "Clóset abierto, televisor y escritorio de madera" },
      { src: fotos.dobleBano, alt: "Baño con mampara de vidrio, ducha y toallas" },
    ],
    video: base + "/video/doble.mp4",
  },
  {
    id: "triple",
    nombre: "Habitación Triple",
    nombreCorto: "Triple",
    descripcion:
      "Tres camas en una habitación amplia, con mantas azul petróleo y un tejido fucsia al centro. Para familias y grupos.",
    camas: "3 camas",
    capacidad: "3 personas",
    precio: null,
    servicios: [
      "Televisor de pantalla plana",
      "Escritorio con silla",
      "Frigobar",
      "Clóset abierto",
      "Teléfono",
      "Baño privado con tina y ducha",
      "Toallas",
    ],
    puntos: [
      { x: 40, y: 63, titulo: "Tejido fucsia", texto: "Rombos y franjas en la cama del centro." },
      { x: 54, y: 24, titulo: "Cuadro del árbol azul", texto: "Del mismo tono que las mantas." },
      { x: 20, y: 34, titulo: "Cortinas y visillo", texto: "Doble capa para regular la luz." },
      { x: 74, y: 74, titulo: "Manta azul petróleo", texto: "El color de la marca, en dos de las camas." },
    ],
    fotos: [
      { src: fotos.tripleCamas, alt: "Habitación Triple con tres camas, mantas azules y tejido fucsia" },
      { src: fotos.triplePanorama, alt: "Vista general de la Triple con escritorio, televisor y clóset" },
      { src: fotos.tripleCloset, alt: "Clóset abierto con frigobar junto a la cortina" },
      { src: fotos.tripleBano, alt: "Baño con tina, mampara de vidrio y toallas" },
    ],
  },
];
