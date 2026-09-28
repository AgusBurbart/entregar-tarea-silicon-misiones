// Paso 5 — Botón principal, ocupa todo el ancho de la tarjeta.
export default function BotonGenerar({ onGenerar }) {
  return (
    <button type="button" className="generar" onClick={onGenerar}>
      GENERAR →
    </button>
  );
}
