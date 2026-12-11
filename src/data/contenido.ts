import { fotos } from "./fotos";

export const atributos = [
  {
    id: "arquitectura",
    titulo: "Arquitectura y diseño",
    texto: "Madera, blanco y líneas rectas. Cada mueble hecho para su pared.",
    foto: fotos.triplePanorama,
    alt: "Habitación con panel de madera, escritorio y tres camas",
    href: "#arquitectura",
  },
  {
    id: "descanso",
    titulo: "Descanso y bienestar",
    texto: "Sábanas blancas, cortinas gruesas y una tina al final del día.",
    foto: fotos.ejecutivaVista,
    alt: "Cama con cojines cobre bajo un cuadro de árbol dorado",
    href: "#habitaciones",
  },
  {
    id: "gastronomia",
    titulo: "Gastronomía",
    texto: "Jugo, café, fruta y algo caliente para empezar bien.",
    foto: fotos.desayunoCafe,
    alt: "Café, jugo de naranja y crepes con mermelada",
    href: "#gastronomia",
  },
  {
    id: "experiencias",
    titulo: "Experiencias",
    texto: "La plaza, su pileta y las calles del centro de Moquegua.",
    foto: fotos.plaza,
    alt: "Pileta de la Plaza de Armas de Moquegua rodeada de flores",
    href: "#moquegua",
  },
  {
    id: "naturaleza",
    titulo: "Naturaleza y entorno",
    texto: "Un valle verde en medio del desierto, con sol casi todo el año.",
    foto: fotos.valle,
    alt: "Campos de maíz y valle verde con la ciudad de Moquegua al fondo",
    href: "#moquegua",
  },
];

/** Lugares públicos de la región. No son servicios del hotel. */
export const lugares = [
  {
    id: "baul",
    nombre: "Cerro Baúl",
    texto:
      "La meseta que los wari convirtieron en centro ceremonial hace más de mil años. Su cima plana se reconoce desde lejos, a unos 18 km de la ciudad.",
    foto: fotos.cerroBaul,
    posicion: "45% 20%",
  },
  {
    id: "plaza",
    nombre: "Plaza de Armas",
    texto:
      "Árboles altos, flores de estación y una pileta de hierro atribuida a Gustave Eiffel. El mejor sitio para ver pasar la tarde.",
    foto: fotos.plaza,
    posicion: "50% 50%",
  },
  {
    id: "museo",
    nombre: "Museo Contisuyo",
    texto:
      "La historia de los pueblos de la región, contada detrás de una portada de piedra frente a la plaza.",
    foto: fotos.museo,
    posicion: "45% 50%",
  },
  {
    id: "vino",
    nombre: "Vino y pisco",
    texto:
      "Las antiguas tinajas de barro recuerdan siglos de viñas en el valle. Hoy varias bodegas forman parte de la ruta del pisco.",
    foto: fotos.tinaja,
    posicion: "50% 30%",
  },
  {
    id: "campina",
    nombre: "La campiña",
    texto:
      "Maizales y chacras que bajan hasta el río, con la ciudad detrás. Basta salir del centro para encontrarla.",
    foto: fotos.valle,
    posicion: "50% 70%",
  },
];

export type Forma = "alta" | "cuadrada" | "panoramica";

export const galeria: { src: (typeof fotos)[keyof typeof fotos]; alt: string; forma: Forma }[] = [
  { src: fotos.ejecutivaCama, alt: "Sol de la tarde sobre la cama de la Ejecutiva", forma: "alta" },
  { src: fotos.desayunoMesa, alt: "Desayuno con jugo, crepes, alfajores y fruta", forma: "panoramica" },
  { src: fotos.texturaFranjas, alt: "Tejido de franjas fucsia, azul y naranja", forma: "cuadrada" },
  { src: fotos.estandarDetalle, alt: "Cama de la Estándar con su tejido naranja", forma: "alta" },
  { src: fotos.tripleHuespedes, alt: "Tres amigas conversan en la habitación Triple", forma: "panoramica" },
  { src: fotos.ejecutivaEscritorio, alt: "Girasoles sobre el escritorio de la Ejecutiva", forma: "alta" },
  { src: fotos.desayunoFruta, alt: "Plato de fruta con papaya y piña", forma: "cuadrada" },
  { src: fotos.ciudad, alt: "Techos de Moquegua y cerros al fondo", forma: "panoramica" },
  { src: fotos.estandarAmbiente, alt: "Escritorio, televisor y clóset de madera", forma: "alta" },
  { src: fotos.desayunoHuevos, alt: "Huevos revueltos con embutidos", forma: "cuadrada" },
  { src: fotos.triplePanorama, alt: "Vista general de la habitación Triple", forma: "panoramica" },
];

/** Las licencias Creative Commons obligan a mantener estos créditos visibles. */
export const creditos = [
  { obra: "Cerro Baúl", autor: "Randal Sheppard", licencia: "CC BY-SA 2.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/2.0", url: "https://commons.wikimedia.org/wiki/File:Cerro_Ba%C3%BAl._Moquegua,_Peru.jpg" },
  { obra: "Campiña de Moquegua", autor: "Ciudades", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", url: "https://commons.wikimedia.org/wiki/File:Ciudad_de_Moquegua_en_el_Per%C3%BA_12.jpg" },
  { obra: "Ciudad de Moquegua", autor: "Ciudades", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", url: "https://commons.wikimedia.org/wiki/File:Ciudad_de_Moquegua_en_el_Per%C3%BA_7.jpg" },
  { obra: "Plaza de Armas", autor: "Ibrehaut", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", url: "https://commons.wikimedia.org/wiki/File:Plaza_de_Armas_de_Moquegua_01.jpg" },
  { obra: "Museo Contisuyo", autor: "Ibrehaut", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", url: "https://commons.wikimedia.org/wiki/File:Plaza_de_Armas_de_Moquegua_02.jpg" },
  { obra: "Tinaja de vino", autor: "Fidelmoquegua", licencia: "CC BY-SA 3.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0", url: "https://commons.wikimedia.org/wiki/File:Moquegua_-_Tinaja_de_vino.jpg" },
];
