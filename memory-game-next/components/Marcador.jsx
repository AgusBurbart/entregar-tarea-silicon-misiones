import { formatearTiempo } from "@/lib/juego";


export default function Marcador({ segundos, movimientos }) {
  return (
    <footer className="marcador">
      <div className="marcador__tarjeta">
        <span className="marcador__numero">{formatearTiempo(segundos)}</span>
        <span className="marcador__label">Tiempo</span>
      </div>
      <div className="marcador__tarjeta">
        <span className="marcador__numero">{movimientos}</span>
        <span className="marcador__label">Movimientos</span>
      </div>
    </footer>
  );
}
