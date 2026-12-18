// Lógica pura del generador: no toca React ni el DOM.
// Son funciones que reciben datos y devuelven datos, así se pueden
// probar solas y la UI queda limpia.

export const CARACTERES = {
  mayusculas: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  minusculas: "abcdefghijklmnopqrstuvwxyz",
  numeros: "0123456789",
  simbolos: "!@#$%^&*",
};

// Paso 6 (a) — Arma el string de caracteres permitidos según las opciones marcadas.
export function armarPermitidos({ mayusculas, minusculas, numeros, simbolos }) {
  let permitidos = "";
  if (mayusculas) permitidos += CARACTERES.mayusculas;
  if (minusculas) permitidos += CARACTERES.minusculas;
  if (numeros) permitidos += CARACTERES.numeros;
  if (simbolos) permitidos += CARACTERES.simbolos;
  return permitidos;
}

// Número entero al azar entre 0 y max - 1 con crypto.getRandomValues, que es
// criptográficamente seguro (Math.random no lo es). Descarta los valores del
// final del rango que no completan una vuelta entera: así todos los
// caracteres tienen la misma probabilidad de salir (sin sesgo del módulo).
function enteroAlAzar(max) {
  const limite = Math.floor(0x100000000 / max) * max;
  const numero = new Uint32Array(1);
  do {
    crypto.getRandomValues(numero);
  } while (numero[0] >= limite);
  return numero[0] % max;
}

// Paso 6 (b) — Elige `longitud` caracteres al azar del string de permitidos.
export function crearPassword(longitud, opciones) {
  const permitidos = armarPermitidos(opciones);
  if (permitidos === "") return "";

  let resultado = "";
  for (let i = 0; i < longitud; i++) {
    resultado += permitidos[enteroAlAzar(permitidos.length)];
  }
  return resultado;
}

// Paso 8 — Fortaleza por puntos: 1 por cada tipo de carácter marcado (0-4)
// y 1 más si la longitud es >= 12. Devuelve el nivel (1 a 4) y su etiqueta.
export function calcularFortaleza(longitud, opciones) {
  const tiposMarcados = Object.values(opciones).filter(Boolean).length;
  const puntos = tiposMarcados + (longitud >= 12 ? 1 : 0);

  if (puntos <= 1) return { nivel: 1, etiqueta: "Muy débil" };
  if (puntos === 2) return { nivel: 2, etiqueta: "Débil" };
  if (puntos === 3) return { nivel: 3, etiqueta: "Media" };
  return { nivel: 4, etiqueta: "Fuerte" };
}
