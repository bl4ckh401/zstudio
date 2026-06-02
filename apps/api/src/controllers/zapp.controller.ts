import { buildZappFromPrompt } from "../services/ai.client";

export async function generateZappHandler(request: any, reply: any) {
  const { prompt } = request.body;

  if (!prompt) {
    return reply.code(400).send({ error: "Prompt is required" });
  }

  const zappIR = await buildZappFromPrompt(prompt);

  return {
    success: true,
    zappIR
  };
}