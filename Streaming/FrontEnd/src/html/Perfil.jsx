import { useEffect, useState } from "react";
import "../css/perfil.css";
import { carregarPerfil } from "../js/perfil";

export default function Perfil() {
  const [user, setUser] = useState({});

  useEffect(() => {
    carregarPerfil(setUser);
  }, []);

  return (
    <div className="perfil">
      <h2>Perfil</h2>
      <p>Nome: {user.nome}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}
