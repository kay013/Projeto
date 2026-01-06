export function recomendar(filmes) {
    return filmes.sort(() => 0.5 - Math.random()).slice(0, 3);
  }
  