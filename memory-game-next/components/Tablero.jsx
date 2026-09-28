import Ficha from "./Ficha";


export default function Tablero({ fichas, onVoltear, bloqueado, columnas = 4 }) {
  return (
    <section
      className="tablero"
      style={{ "--columnas": columnas }}
      aria-label="Tablero de juego"
    >
      {fichas.map((ficha) => (
        <Ficha
          key={ficha.id}
          ficha={ficha}
          onVoltear={onVoltear}
          deshabilitada={bloqueado}
        />
      ))}
    </section>
  );
}
