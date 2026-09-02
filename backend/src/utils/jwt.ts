import jwt from "jsonwebtoken";
import { env } from "@/config/env.js";
import type { AuthPayload } from "@/types/index.js";

export function generateToken(payload: AuthPayload): string {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: "7d" });
}

export function verifyToken(token: string): AuthPayload {
  return jwt.verify(token, env.jwtSecret) as AuthPayload;
}
