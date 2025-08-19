import jwt from "jsonwebtoken";

export function generateAccessToken(userId, secret, expiresIn = "7d") {
  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }
  return jwt.sign({ sub: userId }, secret, { expiresIn });
}

