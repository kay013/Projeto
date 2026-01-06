import api from "../services/api";

export async function login(setPagina) {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  const res = await api.post("/auth/login", { email, senha });

  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
    setPagina("perfil");
  } else {
    alert("Login inválido");
  }
}
