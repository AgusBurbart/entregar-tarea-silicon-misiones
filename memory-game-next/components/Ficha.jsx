
export default function Ficha({ ficha, onVoltear, deshabilitada }) {
  const visible = ficha.dadaVuelta || ficha.encontrada;

  return (
    <button
      type="button"
      className={`ficha${ficha.encontrada ? " ficha--encontrada" : ""}`}
      onClick={() => onVoltear(ficha.id)}
      disabled={visible || deshabilitada}
      aria-label={
        visible ? `Ficha con el número ${ficha.valor}` : "Ficha oculta"
      }
    >
      <span
        className={`ficha__interior${
          visible ? " ficha__interior--volteada" : ""
        }`}
      >
        <span className="ficha__cara ficha__cara--dorso" aria-hidden="true">
          ?
        </span>
        <span className="ficha__cara ficha__cara--frente" aria-hidden="true">
          {ficha.valor}
        </span>
      </span>
    </button>
  );
}
