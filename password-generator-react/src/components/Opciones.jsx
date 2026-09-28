// Paso 4 — Las 4 opciones como checkboxes controlados (checked + onChange).
// Recibe una lista y la renderiza con map (con key).
export default function Opciones({ opciones }) {
  return (
    <fieldset className="opciones">
      <legend className="oculto">Tipos de caracteres a incluir</legend>

      {opciones.map(({ id, etiqueta, marcada, alCambiar }) => (
        <label key={id} className="opcion">
          <input
            type="checkbox"
            checked={marcada}
            onChange={(e) => alCambiar(e.target.checked)}
          />
          <span>{etiqueta}</span>
        </label>
      ))}
    </fieldset>
  );
}
