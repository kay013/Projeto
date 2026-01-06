import jwt from "jsonwebtoken";

export function proteger(req, res, next) {
  const token = req.headers.authorization;

  if (!token) return res.status(401).json({ erro: "Acesso negado" });

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ erro: "Token inválido" });
  }
}
