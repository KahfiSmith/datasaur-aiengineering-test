import Fastify from "fastify";
import cors from "@fastify/cors";
import dotenv from "dotenv";

dotenv.config();

const fastify = Fastify({
  logger: process.env.NODE_ENV !== "test",
});

const port = parseInt(process.env.PORT || "3000", 10);
const host = "0.0.0.0";

await fastify.register(cors, {
  origin: true,
});

fastify.get("/api/status", async () => {
  return {
    status: "ok",
    service: "habit-shaper-backend",
    framework: "fastify",
  };
});

async function start() {
  try {
    await fastify.listen({ port, host });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

start();
