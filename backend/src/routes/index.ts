import type { FastifyInstance } from "fastify";
import { authRoutes } from "@/routes/auth.routes.js";
import { habitRoutes } from "@/routes/habits.routes.js";
import { goalRoutes } from "@/routes/goals.routes.js";
import { testDbConnection } from "@/config/db.js";

export async function apiRouter(fastify: FastifyInstance) {
  fastify.register(authRoutes, { prefix: "/auth" });
  fastify.register(habitRoutes, { prefix: "/habits" });
  fastify.register(goalRoutes, { prefix: "/goals" });

  fastify.get("/status", async () => {
    const isDbConnected = await testDbConnection();
    return {
      status: isDbConnected ? "ok" : "degraded",
      timestamp: new Date().toISOString(),
      service: "habit-shaper-backend",
      framework: "fastify",
      services: {
        database: isDbConnected ? "connected" : "disconnected",
      },
    };
  });
}
