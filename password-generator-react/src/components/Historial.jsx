// Bonus — Historial de las últimas contraseñas generadas (lista con map).
export default function Historial({ items }) {
  if (items.length === 0) return null;

  return (
    <section className="historial">
      <h2 className="historial__titulo">Últimas contraseñas</h2>
      <ul className="historial__lista">
        {items.map((item) => (
          <li key={item.id} className="historial__item">
            {item.valor}
          </li>
        ))}
      </ul>
    </section>
  );
}
