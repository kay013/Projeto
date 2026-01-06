import api from "../services/api";

export async function listarFilmes(setFilmes) {
  const res = await api.get("/filmes");
  setFilmes(res.data);
}
