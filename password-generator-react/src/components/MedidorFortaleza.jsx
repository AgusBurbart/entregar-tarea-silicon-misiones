// Paso 8 + bonus — Medidor de fortaleza con texto y barra de colores.
// `fortaleza` es null hasta la primera generación (renderizado condicional).
const SEGMENTOS = [1, 2, 3, 4];

export default function MedidorFortaleza({ fortaleza }) {
  const nivel = fortaleza ? fortaleza.nivel : 0;

  return (
    <div className="medidor">
      <span className="medidor__titulo">Fortaleza</span>

      <div className="medidor__derecha">
        <span
          className={`medidor__texto${nivel ? ` nivel-${nivel}` : ""}`}
          aria-live="polite"
        >
          {fortaleza ? fortaleza.etiqueta : "—"}
        </span>

        <div className="medidor__barra" aria-hidden="true">
          {SEGMENTOS.map((n) => (
            <span
              key={n}
              className={`medidor__segmento${n <= nivel ? ` lleno nivel-${nivel}` : ""}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
