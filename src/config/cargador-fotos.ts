/** Solo en la versión estática: apunta a las copias WebP ya redimensionadas. */
export default function cargadorFotos({ src, width }: { src: string; width: number }) {
  return src.replace(/\.(jpe?g|png)$/, `-${width}.webp`);
}
