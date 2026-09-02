import Fastify from "fastify";
import cors from "@fastify/cors";
import { env } from "@/config/env.js";
import { runMigrations } from "@/config/migrate.js";
import { apiRouter } from "@/routes/index.js";

const fastify = Fastify({
  logger: env.nodeEnv !== "test",
});

await fastify.register(cors, {
  origin: true,
  credentials: true,
});

await fastify.register(apiRouter, { prefix: "/api" });

async function start() {
  let retries = 5;
  while (retries > 0) {
    try {
      await runMigrations();
      break;
    } catch (err) {
      retries--;
      fastify.log.warn(`Waiting for database readiness... (${retries} attempts left)`);
      if (retries === 0) {
        fastify.log.error(err, "Failed to execute database migrations");
      } else {
        await new Promise((res) => setTimeout(res, 2000));
      }
    }
  }

  try {
    await fastify.listen({ port: env.port, host: env.host });
    console.log(`Backend server listening on http://${env.host}:${env.port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

start();
