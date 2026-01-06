import "../css/navbar.css";

export default function Navbar({ setPagina }) {
  return (
    <nav>
      <button onClick={() => setPagina("perfil")}>Perfil</button>
      <button onClick={() => setPagina("filmes")}>Filmes</button>
      <button onClick={() => setPagina("series")}>Séries</button>
      <button onClick={() => setPagina("config")}>Configurações</button>
    </nav>
  );
}
