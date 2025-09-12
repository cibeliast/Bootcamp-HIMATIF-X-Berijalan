import jwt from "jsonwebtoken";

export function UGenerateToken(payload: object): string {
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET environment variable is not set");
  }

  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
}