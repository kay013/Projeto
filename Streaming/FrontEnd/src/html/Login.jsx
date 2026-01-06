import "../css/login.css";
import { login } from "../js/auth";

export default function Login({ setPagina }) {
  return (
    <div className="login">
      <h2>Login</h2>
      <input id="email" placeholder="Email" />
      <input id="senha" type="password" placeholder="Senha" />
      <button onClick={() => login(setPagina)}>Entrar</button>
    </div>
  );
}
