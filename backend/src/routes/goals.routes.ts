import type { FastifyInstance } from "fastify";
import {
  handleListGoals,
  handleCreateGoal,
  handleUpdateGoal,
  handleDeleteGoal,
} from "@/controllers/goal.controller.js";
import { authenticate } from "@/middleware/auth.js";

export async function goalRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", authenticate);

  fastify.get("/", handleListGoals);
  fastify.post("/", handleCreateGoal);
  fastify.put("/:id", handleUpdateGoal);
  fastify.delete("/:id", handleDeleteGoal);
}
