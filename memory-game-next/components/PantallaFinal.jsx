import { formatearTiempo } from "@/lib/juego";

export default function PantallaFinal({ segundos, movimientos, onReiniciar }) {
  return (
    <div className="final" role="dialog" aria-label="Partida terminada">
      <div className="final__tarjeta">
        <h2>¡Lo lograste! 🎉</h2>
        <p>
          Encontraste los 8 pares en{" "}
          <strong>{formatearTiempo(segundos)}</strong> y{" "}
          <strong>{movimientos}</strong> movimientos.
        </p>
        <button
          type="button"
          className="boton boton--primario"
          onClick={onReiniciar}
        >
          Jugar de nuevo
        </button>
      </div>
    </div>
  );
}
