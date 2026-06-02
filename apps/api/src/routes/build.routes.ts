import type { FastifyInstance } from "fastify";
import { generateZApp } from "../../../../packages/zapp-generator/src";
import { validateBlueprint } from "../../../../packages/zapp-generator/src/compiler/blueprint.validator";
import { generateCode } from "../../../../packages/zapp-generator/src/generator/code.generator";
export async function buildRoutes(app: any) {

    app.post("/build", async (req: any, reply: any) => {
        try {
            const { zappIR } = req.body;

            console.log("📥 zappIR received:", zappIR);

            const blueprint = generateZApp(zappIR);
            console.log("🧠 blueprint:", blueprint);

            const validation = validateBlueprint(blueprint);
            console.log("🔍 validation:", validation);

            if (!validation.valid) {
                console.log("❌ validation failed:", validation.errors);
                return reply.code(400).send({
                    success: false,
                    errors: validation.errors
                });
            }

            const buildResult = await generateCode(blueprint);

            console.log("🏗 buildResult:", buildResult);

            if (!buildResult.success) {
                console.log("❌ BUILD FAILED:", (buildResult as any).error);

                return reply.code(500).send({
                    success: false,
                    error: (buildResult as any).error || "Unknown build error"
                });
            }

            return {
                success: true,
                blueprint,
                build: buildResult
            };

        } catch (err: any) {
            console.error("💥 BUILD ROUTE CRASH:", err);

            return reply.code(500).send({
                success: false,
                error: err.message,
                stack: err.stack
            });
        }
    });
}