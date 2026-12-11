# Antawa Lifestyle Hotel

Web del hotel Antawa Lifestyle, en Moquegua, Perú. Hecha con Next.js, TypeScript, Tailwind CSS y Motion.

## Ver la web en tu computadora

Necesitas Node.js 22 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Cambiar el contenido

| Qué quieres cambiar | Dónde |
| --- | --- |
| Teléfono, WhatsApp, correo, dirección, redes y horario del desayuno | `src/config/site.ts` |
| Habitaciones: textos, camas, capacidad, servicios, precio y puntos sobre la foto | `src/data/habitaciones.ts` |
| Lugares de Moquegua, galería y créditos | `src/data/contenido.ts` |
| Fotos | `src/assets/fotos` (mismo nombre de archivo) |
| Videos | `public/video` |
| Colores y letras | `src/styles/globals.css` |

Para publicar un precio, cambia `precio: null` por un texto, por ejemplo `precio: "Desde S/ 000"`.

## Por confirmar con el hotel

- Tarifas y horario del desayuno. Mientras no estén, la web invita a consultar.
- Capacidad de cada habitación: está marcada como referencial.
- Texto de la política de privacidad.

## Publicación

Cada cambio en la rama `main` se publica solo en GitHub Pages (`.github/workflows/publicar.yml`).
Para generar la web a mano: `npm run build:estatico`. El resultado queda en la carpeta `out`.

Las consultas del formulario abren WhatsApp o el correo del visitante. La web no guarda datos ni confirma reservas.

## Créditos

Las fotos de Moquegua tienen licencia Creative Commons. Los créditos del pie de página son obligatorios: no los quites.
Las fotos de las habitaciones y el logo pertenecen al hotel.
