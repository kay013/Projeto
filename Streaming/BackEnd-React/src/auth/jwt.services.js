import jwt from "jsonwebtoken";

export function gerarToken(user) {
  return jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: "2h"
  });
}
