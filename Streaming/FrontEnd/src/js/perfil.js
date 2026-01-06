import api from "../services/api";

export async function carregarPerfil(setUser) {
  const token = localStorage.getItem("token");

  const res = await api.get("/user", {
    headers: { Authorization: token },
  });

  setUser(res.data);
}
