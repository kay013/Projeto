import "../css/config.css";

export default function Config() {
  function mudarTema() {
    document.body.classList.toggle("dark");
  }

  return (
    <div className="config">
      <h2>Configurações</h2>
      <button onClick={mudarTema}>Modo Escuro</button>
    </div>
  );
}
