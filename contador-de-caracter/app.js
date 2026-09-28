
const LIMITE = 280;

const area = document.querySelector("#texto");
const caracteres = document.querySelector("#caracteres");
const palabras = document.querySelector("#palabras");
const sinEspacios = document.querySelector("#sinEspacios");
const restantes = document.querySelector("#restantes");
const barra = document.querySelector("#barra");
const aviso = document.querySelector("#aviso");
const botonLimpiar = document.querySelector("#limpiar");

function actualizar() {
  const texto = area.value;

  caracteres.textContent = texto.length;

  const textoSinBordes = texto.trim();
  palabras.textContent =
    textoSinBordes === "" ? 0 : textoSinBordes.split(/\s+/).length;

  sinEspacios.textContent = texto.replaceAll(" ", "").length;

  const restan = LIMITE - texto.length;
  restantes.textContent = restan;

  const porcentaje = Math.min((texto.length / LIMITE) * 100, 100);
  barra.style.width = `${porcentaje}%`;

  const excedido = texto.length > LIMITE;
  area.classList.toggle("excedido", excedido);
  barra.classList.toggle("excedido", excedido);
  aviso.hidden = !excedido;
}


area.addEventListener("input", actualizar);

botonLimpiar.addEventListener("click", () => {
  area.value = "";
  actualizar();
  area.focus();
});

actualizar();
