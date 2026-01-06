import { useState } from "react";
import Login from "./html/Login";
import Perfil from "./html/Perfil";
import Config from "./html/Config";
import Filmes from "./html/Filmes";
import Series from "./html/Series";
import Navbar from "./html/Navbar";

export default function App() {
  const [pagina, setPagina] = useState("login");

  if (pagina === "login") return <Login setPagina={setPagina} />;

  return (
    <>
      <Navbar setPagina={setPagina} />
      {pagina === "perfil" && <Perfil />}
      {pagina === "config" && <Config />}
      {pagina === "filmes" && <Filmes />}
      {pagina === "series" && <Series />}
    </>
  );
}
