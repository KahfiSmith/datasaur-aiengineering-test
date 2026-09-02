import type { FastifyInstance } from "fastify";
import {
  handleListHabits,
  handleCreateHabit,
  handleUpdateHabit,
  handleDeleteHabit,
  handleCompleteHabit,
  handleRelapseHabit,
} from "@/controllers/habit.controller.js";
import { authenticate } from "@/middleware/auth.js";

export async function habitRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", authenticate);

  fastify.get("/", handleListHabits);
  fastify.post("/", handleCreateHabit);
  fastify.put("/:id", handleUpdateHabit);
  fastify.delete("/:id", handleDeleteHabit);
  fastify.post("/:id/complete", handleCompleteHabit);
  fastify.post("/:id/relapse", handleRelapseHabit);
}
