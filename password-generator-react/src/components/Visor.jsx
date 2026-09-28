// Pasos 2 y 9 — El visor: muestra la contraseña y el botón de copiar.
export default function Visor({ password, copiado, onCopiar }) {
  return (
    <div className="visor">
      {/* Región "live": el lector de pantalla anuncia el aviso cuando aparece */}
      <div className="visor__aviso" aria-live="polite">
        {copiado && <span className="visor__copiado">¡Copiado!</span>}
      </div>

      <input
        className="visor__campo"
        type="text"
        readOnly
        value={password}
        placeholder="P4$5W0rD!"
        aria-label="Contraseña generada"
      />

      <button
        type="button"
        className="visor__copiar"
        onClick={onCopiar}
        disabled={!password}
        aria-label="Copiar contraseña"
        title="Copiar"
      >
        📋
      </button>
    </div>
  );
}
