"use client";

import { useCallback, useEffect, useState } from "react";
import Tablero from "@/components/Tablero";
import Marcador from "@/components/Marcador";
import PantallaFinal from "@/components/PantallaFinal";
import { crearTablero } from "@/lib/juego";

export default function Home() {

  const [fichas, setFichas] = useState(crearTablero);
  const [movimientos, setMovimientos] = useState(0);
  const [segundos, setSegundos] = useState(0);
  const [jugando, setJugando] = useState(false);

  const ganado = fichas.every((f) => f.encontrada);
  const volteadas = fichas.filter((f) => f.dadaVuelta && !f.encontrada);
  const evaluando = volteadas.length === 2;

 
  useEffect(() => {
    if (!jugando || ganado) return undefined;
    const id = setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [jugando, ganado]);


  useEffect(() => {
    if (volteadas.length !== 2) return undefined;

    const [a, b] = volteadas;
    const coinciden = a.valor === b.valor;
  
    const espera = coinciden ? 0 : 900;

    const timeoutId = setTimeout(() => {
      setFichas((prev) =>
        prev.map((f) => {
          if (f.id !== a.id && f.id !== b.id) return f;
          return coinciden
            ? { ...f, encontrada: true }
            : { ...f, dadaVuelta: false };
        })
      );
      setMovimientos((m) => m + 1);
    }, espera);

    return () => clearTimeout(timeoutId);

  }, [volteadas.length]);


  const voltear = useCallback(
    (id) => {
      if (evaluando) return;
      setJugando(true);
      setFichas((prev) => {
        const objetivo = prev.find((f) => f.id === id);
        if (!objetivo || objetivo.dadaVuelta || objetivo.encontrada) {
          return prev;
        }
        const yaVolteadas = prev.filter(
          (f) => f.dadaVuelta && !f.encontrada
        );
        if (yaVolteadas.length >= 2) return prev;
        return prev.map((f) =>
          f.id === id ? { ...f, dadaVuelta: true } : f
        );
      });
    },
    [evaluando]
  );

  
  const reiniciar = useCallback(() => {
    setFichas(crearTablero());
    setMovimientos(0);
    setSegundos(0);
    setJugando(false);
  }, []);

  return (
    <main className="pagina">
      <header className="encabezado">
        <h1>memory</h1>
        <button
          type="button"
          className="boton boton--secundario"
          onClick={reiniciar}
        >
          Nueva partida
        </button>
      </header>

      <Tablero fichas={fichas} onVoltear={voltear} bloqueado={evaluando} />

      <Marcador segundos={segundos} movimientos={movimientos} />

      {ganado && (
        <PantallaFinal
          segundos={segundos}
          movimientos={movimientos}
          onReiniciar={reiniciar}
        />
      )}
    </main>
  );
}
