import type { FastifyInstance } from "fastify";
import { handleRegister, handleLogin, handleGetMe } from "@/controllers/auth.controller.js";
import { authenticate } from "@/middleware/auth.js";

export async function authRoutes(fastify: FastifyInstance) {
  fastify.post("/register", handleRegister);
  fastify.post("/login", handleLogin);
  fastify.get("/me", { preHandler: authenticate }, handleGetMe);
}
