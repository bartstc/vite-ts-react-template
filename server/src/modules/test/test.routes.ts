import type { FastifyInstance } from "fastify";
import { resetDatabase } from "@/db/seed.js";

export async function testRoutes(app: FastifyInstance): Promise<void> {
  app.get("/api/hello-world-1", async (_request, reply) => {
    reply.code(200).send({ message: "Hello World" });
  });

  app.get("/api/hello-world-2", async (_request, reply) => {
    reply.code(200).send({ message: "Hello World" });
  });

  app.post("/api/test/reset", async (_request, reply) => {
    await resetDatabase();
    reply.send({ message: "Database reset to seed state" });
  });
}
