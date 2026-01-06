export async function autenticar(dados) {
    return fetch("http://localhost/database/php/login.php", {
      method: "POST",
      body: JSON.stringify(dados),
    });
  }
  