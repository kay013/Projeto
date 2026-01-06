import { useEffect, useState } from "react";
import "../css/filmes.css";
import { listarFilmes } from "../js/filmes";

export default function Filmes() {
  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    listarFilmes(setFilmes);
  }, []);

  return (
    <div className="lista">
      <h2>Filmes</h2>
      {filmes.map(f => (
        <div key={f.id} className="card">{f.titulo}</div>
      ))}
    </div>
  );
}
