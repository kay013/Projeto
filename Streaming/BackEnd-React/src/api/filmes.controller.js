import { db } from "../config/database.js";

export function listarFilmes(req, res) {
  db.query("SELECT * FROM filmes", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
}
