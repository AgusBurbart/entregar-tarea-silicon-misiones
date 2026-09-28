// Paso 3 — Slider de longitud: input controlado (value + onChange).
export default function SelectorLongitud({ longitud, onCambiar, min = 0, max = 20 }) {
  // Solo para pintar la parte "llena" del slider (unitless, de 0 a 100)
  const porcentaje = ((longitud - min) / (max - min)) * 100;

  return (
    <div className="longitud">
      <div className="longitud__fila">
        <label className="longitud__etiqueta" htmlFor="longitud">
          Longitud
        </label>
        <output className="longitud__valor" htmlFor="longitud">
          {longitud}
        </output>
      </div>

      <input
        id="longitud"
        className="longitud__slider"
        type="range"
        min={min}
        max={max}
        value={longitud}
        onChange={(e) => onCambiar(Number(e.target.value))}
        style={{ "--p": porcentaje }}
      />
    </div>
  );
}
