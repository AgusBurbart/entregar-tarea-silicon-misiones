import { useEffect, useRef, useState } from "react";
import Visor from "./components/Visor";
import SelectorLongitud from "./components/SelectorLongitud";
import Opciones from "./components/Opciones";
import MedidorFortaleza from "./components/MedidorFortaleza";
import BotonGenerar from "./components/BotonGenerar";
import Historial from "./components/Historial";
import {
  armarPermitidos,
  calcularFortaleza,
  crearPassword,
} from "./utils/password";

const MAX_HISTORIAL = 5;

export default function App() {
  // Paso 3 y 4 — Estado de los inputs controlados
  const [longitud, setLongitud] = useState(10);
  const [conMayusculas, setConMayusculas] = useState(true);
  const [conMinusculas, setConMinusculas] = useState(true);
  const [conNumeros, setConNumeros] = useState(true);
  const [conSimbolos, setConSimbolos] = useState(true);

  // Estado del resultado
  const [password, setPassword] = useState("");
  const [fortaleza, setFortaleza] = useState(null); // Paso 8
  const [error, setError] = useState(""); // Paso 7
  const [copiado, setCopiado] = useState(false); // Paso 9
  const [historial, setHistorial] = useState([]); // Bonus
  const siguienteId = useRef(0);

  const opciones = {
    mayusculas: conMayusculas,
    minusculas: conMinusculas,
    numeros: conNumeros,
    simbolos: conSimbolos,
  };

  const listaOpciones = [
    { id: "mayusculas", etiqueta: "Incluir mayúsculas", marcada: conMayusculas, alCambiar: setConMayusculas },
    { id: "minusculas", etiqueta: "Incluir minúsculas", marcada: conMinusculas, alCambiar: setConMinusculas },
    { id: "numeros", etiqueta: "Incluir números", marcada: conNumeros, alCambiar: setConNumeros },
    { id: "simbolos", etiqueta: "Incluir símbolos", marcada: conSimbolos, alCambiar: setConSimbolos },
  ];

  // Pasos 6, 7 y 8 — Generar la contraseña (con validación y fortaleza)
  function generarPassword() {
    // Paso 7 — Validación: sin opciones o longitud 0 no se genera nada
    if (armarPermitidos(opciones) === "") {
      setError("Marcá al menos una opción");
      return;
    }
    if (longitud === 0) {
      setError("Elegí una longitud mayor a 0");
      return;
    }

    const nueva = crearPassword(longitud, opciones);

    setError("");
    setPassword(nueva);
    setFortaleza(calcularFortaleza(longitud, opciones));
    setCopiado(false);
    setHistorial((prev) =>
      [{ id: siguienteId.current++, valor: nueva }, ...prev].slice(0, MAX_HISTORIAL)
    );
  }

  // Paso 9 — Copiar al portapapeles (si no hay contraseña, no hace nada)
  async function copiarPassword() {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopiado(true);
    } catch {
      setError("No se pudo copiar al portapapeles");
    }
  }

  // Paso 9 — El "¡Copiado!" se apaga solo a los 2 segundos
  useEffect(() => {
    if (!copiado) return undefined;
    const id = setTimeout(() => setCopiado(false), 2000);
    return () => clearTimeout(id);
  }, [copiado]);

  return (
    <main className="pagina">
      <h1 className="pagina__titulo">Generador de contraseñas</h1>

      <section className="tarjeta">
        <Visor
          password={password}
          copiado={copiado}
          onCopiar={copiarPassword}
        />

        <form className="formulario" onSubmit={(e) => e.preventDefault()}>
          <SelectorLongitud longitud={longitud} onCambiar={setLongitud} />
          <Opciones opciones={listaOpciones} />
          <MedidorFortaleza fortaleza={fortaleza} />
          <BotonGenerar onGenerar={generarPassword} />

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </form>

        <Historial items={historial} />
      </section>
    </main>
  );
}
