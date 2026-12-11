import Link from "next/link";
import { Cabecera } from "@/components/Cabecera";

export default function NoEncontrada() {
  return (
    <>
      <Cabecera solida />
      <main className="grid min-h-svh content-center bg-petroleo text-marfil">
        <div className="marco py-32">
          <h1 className="titulo">Esta página no existe</h1>
          <p className="mt-6 text-lg text-arena">Puede que el enlace haya cambiado.</p>
          <Link href="/" className="boton mt-10">
            Volver al inicio
          </Link>
        </div>
      </main>
    </>
  );
}
