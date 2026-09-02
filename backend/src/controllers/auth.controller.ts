import type { FastifyRequest, FastifyReply } from "fastify";
import { authService } from "@/services/auth.service.js";

export async function handleRegister(request: FastifyRequest, reply: FastifyReply) {
  const { email, password } = request.body as { email?: string; password?: string };

  if (!email || !password || typeof email !== "string" || typeof password !== "string") {
    return reply.status(400).send({ message: "Email and password are required" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return reply.status(400).send({ message: "Invalid email address format" });
  }

  if (password.length < 8) {
    return reply.status(400).send({ message: "Password must be at least 8 characters" });
  }

  try {
    const result = await authService.register(email, password);
    return reply.status(201).send(result);
  } catch (error: any) {
    if (error.message === "EMAIL_EXISTS") {
      return reply.status(409).send({ message: "Email is already registered" });
    }
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to register user" });
  }
}

export async function handleLogin(request: FastifyRequest, reply: FastifyReply) {
  const { email, password } = request.body as { email?: string; password?: string };

  if (!email || !password) {
    return reply.status(400).send({ message: "Email and password are required" });
  }

  try {
    const result = await authService.login(email, password);
    return reply.status(200).send(result);
  } catch (error: any) {
    if (error.message === "INVALID_CREDENTIALS") {
      return reply.status(401).send({ message: "Invalid email or password" });
    }
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to login" });
  }
}

export async function handleGetMe(request: FastifyRequest, reply: FastifyReply) {
  if (!request.user) {
    return reply.status(401).send({ message: "Unauthorized" });
  }

  try {
    const user = await authService.getProfile(request.user.id);
    if (!user) {
      return reply.status(404).send({ message: "User not found" });
    }
    return reply.status(200).send({ user });
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to fetch user profile" });
  }
}
