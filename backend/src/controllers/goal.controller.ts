import type { FastifyRequest, FastifyReply } from "fastify";
import { goalService } from "@/services/goal.service.js";
import type { CreateGoalDTO, UpdateGoalDTO } from "@/types/index.js";

export async function handleListGoals(request: FastifyRequest, reply: FastifyReply) {
  const userId = request.user!.id;

  try {
    const goals = await goalService.getUserGoals(userId);
    return reply.status(200).send(goals);
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to fetch goals" });
  }
}

export async function handleCreateGoal(request: FastifyRequest, reply: FastifyReply) {
  const userId = request.user!.id;
  const body = request.body as CreateGoalDTO;

  if (!body.habitId || !body.title) {
    return reply.status(400).send({ message: "Habit ID and goal title are required" });
  }

  try {
    const newGoal = await goalService.createGoal(userId, body);
    return reply.status(201).send(newGoal);
  } catch (error: any) {
    if (error.message === "HABIT_NOT_FOUND") {
      return reply.status(404).send({ message: "Habit not found or not owned by user" });
    }
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to create goal" });
  }
}

export async function handleUpdateGoal(request: FastifyRequest, reply: FastifyReply) {
  const userId = request.user!.id;
  const { id } = request.params as { id: string };
  const body = request.body as UpdateGoalDTO;

  try {
    const updated = await goalService.updateGoal(parseInt(id, 10), userId, body);
    if (!updated) {
      return reply.status(404).send({ message: "Goal not found" });
    }
    return reply.status(200).send({ message: "Goal updated successfully" });
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to update goal" });
  }
}

export async function handleDeleteGoal(request: FastifyRequest, reply: FastifyReply) {
  const userId = request.user!.id;
  const { id } = request.params as { id: string };

  try {
    const deleted = await goalService.deleteGoal(parseInt(id, 10), userId);
    if (!deleted) {
      return reply.status(404).send({ message: "Goal not found" });
    }
    return reply.status(200).send({ message: "Goal deleted successfully" });
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to delete goal" });
  }
}
