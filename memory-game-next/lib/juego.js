
export function crearTablero() {
  const valores = [1, 2, 3, 4, 5, 6, 7, 8];
  const pares = [...valores, ...valores];

  
  for (let i = pares.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pares[i], pares[j]] = [pares[j], pares[i]];
  }

  return pares.map((valor, index) => ({
    id: index,
    valor,
    dadaVuelta: false,
    encontrada: false,
  }));
}


export function formatearTiempo(segundosTotales) {
  const minutos = Math.floor(segundosTotales / 60);
  const segundos = segundosTotales % 60;
  return `${minutos}:${String(segundos).padStart(2, "0")}`;
}
