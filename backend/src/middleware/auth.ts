import type { FastifyRequest, FastifyReply } from "fastify";
import { verifyToken } from "@/utils/jwt.js";
import type { AuthPayload } from "@/types/index.js";

declare module "fastify" {
  interface FastifyRequest {
    user?: AuthPayload;
  }
}

export async function authenticate(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  const authHeader = request.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return reply.status(401).send({ message: "Authentication token required" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);
    request.user = decoded;
  } catch (_error) {
    return reply.status(401).send({ message: "Invalid or expired token" });
  }
}
