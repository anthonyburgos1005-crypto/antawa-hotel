// Construye la web estática y crea cada foto en varios tamaños WebP.
import { execSync } from "node:child_process";
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

execSync("npx next build", { stdio: "inherit", env: { ...process.env, SITIO_ESTATICO: "1" } });

const ANCHOS = [160, 420, 828, 1440, 1920, 2560]; // Iguales a next.config.ts
const carpeta = path.join("out", "_next", "static", "media");
const fotos = (await readdir(carpeta)).filter((f) => /\.(jpe?g|png)$/.test(f));

for (const foto of fotos) {
  const origen = path.join(carpeta, foto);
  await Promise.all(
    ANCHOS.map((ancho) =>
      sharp(origen)
        .resize({ width: ancho, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(origen.replace(/\.(jpe?g|png)$/, `-${ancho}.webp`)),
    ),
  );
}
console.log(`${fotos.length} fotos en ${ANCHOS.length} tamaños`);
