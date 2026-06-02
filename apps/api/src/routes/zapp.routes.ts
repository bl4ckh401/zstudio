import type { FastifyInstance } from "fastify";
import { generateZappHandler } from "../controllers/zapp.controller";

export async function zappRoutes(app: FastifyInstance) {
  app.post("/generate", generateZappHandler);
}