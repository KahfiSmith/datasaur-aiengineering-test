import type { FastifyRequest, FastifyReply } from "fastify";
import { habitService } from "@/services/habit.service.js";
import type { CreateHabitDTO, UpdateHabitDTO } from "@/types/index.js";

export async function handleListHabits(request: FastifyRequest, reply: FastifyReply) {
  const userId = request.user!.id;

  try {
    const habits = await habitService.getUserHabits(userId);
    return reply.status(200).send(habits);
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to fetch habits" });
  }
}

export async function handleCreateHabit(request: FastifyRequest, reply: FastifyReply) {
  const userId = request.user!.id;
  const body = request.body as CreateHabitDTO;

  if (!body.title || !body.type || !["build", "break"].includes(body.type)) {
    return reply.status(400).send({ message: "Title and valid type ('build' or 'break') are required" });
  }

  try {
    const newHabit = await habitService.createHabit(userId, body);
    return reply.status(201).send(newHabit);
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to create habit" });
  }
}

export async function handleUpdateHabit(request: FastifyRequest, reply: FastifyReply) {
  const userId = request.user!.id;
  const { id } = request.params as { id: string };
  const body = request.body as UpdateHabitDTO;

  if (!body.title && body.description === undefined) {
    return reply.status(400).send({ message: "Title or description must be provided" });
  }

  try {
    const updated = await habitService.updateHabit(parseInt(id, 10), userId, body);
    if (!updated) {
      return reply.status(404).send({ message: "Habit not found" });
    }
    return reply.status(200).send({ message: "Habit updated successfully" });
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to update habit" });
  }
}

export async function handleDeleteHabit(request: FastifyRequest, reply: FastifyReply) {
  const userId = request.user!.id;
  const { id } = request.params as { id: string };

  try {
    const deleted = await habitService.deleteHabit(parseInt(id, 10), userId);
    if (!deleted) {
      return reply.status(404).send({ message: "Habit not found" });
    }
    return reply.status(200).send({ message: "Habit deleted successfully" });
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to delete habit" });
  }
}

export async function handleCompleteHabit(request: FastifyRequest, reply: FastifyReply) {
  const userId = request.user!.id;
  const { id } = request.params as { id: string };
  const body = (request.body as { date?: string }) || {};

  try {
    const result = await habitService.completeHabit(parseInt(id, 10), userId, body.date);
    return reply.status(200).send({ message: "Habit marked as completed", date: result.date });
  } catch (error: any) {
    if (error.message === "HABIT_NOT_FOUND") {
      return reply.status(404).send({ message: "Habit not found" });
    }
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to mark habit completion" });
  }
}

export async function handleRelapseHabit(request: FastifyRequest, reply: FastifyReply) {
  const userId = request.user!.id;
  const { id } = request.params as { id: string };
  const body = (request.body as { date?: string; notes?: string }) || {};

  try {
    const result = await habitService.relapseHabit(parseInt(id, 10), userId, body.date, body.notes);
    return reply.status(200).send({ message: "Relapse logged, streak reset", date: result.date });
  } catch (error: any) {
    if (error.message === "HABIT_NOT_FOUND") {
      return reply.status(404).send({ message: "Habit not found" });
    }
    request.log.error(error);
    return reply.status(500).send({ message: "Failed to record relapse" });
  }
}
