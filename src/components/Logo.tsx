import { lema, meseta, palabra } from "./logo-trazos";

export function Logo({ conLema = false, className }: { conLema?: boolean; className?: string }) {
  return (
    <svg
      viewBox={conLema ? "105 408 928 324" : "105 408 928 236"}
      className={className}
      role="img"
      aria-label={conLema ? "Antawa Lifestyle Hotel" : "Antawa"}
    >
      <path d={palabra} fill="currentColor" fillRule="evenodd" />
      <path d={meseta} fill="#c4783c" />
      {conLema && (
        <g transform="translate(225 668) scale(.25)">
          <path d={lema} fill="#dd9262" fillRule="evenodd" />
        </g>
      )}
    </svg>
  );
}

/** Solo la palabra, sin la meseta: se usa en la apertura de la portada. */
export function Palabra({ className }: { className?: string }) {
  return (
    <svg viewBox="105 464 928 178" className={className} aria-hidden="true">
      <path d={palabra} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

export function Meseta({ className }: { className?: string }) {
  return (
    <svg viewBox="739 411 101 53" className={className} aria-hidden="true">
      <path d={meseta} fill="currentColor" />
    </svg>
  );
}
