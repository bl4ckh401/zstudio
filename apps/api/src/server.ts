import Fastify from "fastify";
import cors from "@fastify/cors";
import { zappRoutes } from "./routes/zapp.routes";

import { buildRoutes } from "./routes/build.routes";


const app = Fastify({ logger: true });

// Enable CORS for frontend
app.register(cors, {
  origin: true,
});

// Register routes
app.register(zappRoutes, { prefix: "/api/zapp" });

app.get("/", async () => {
  return {
    status: "ZStudio API is alive ⚡",
    message: "Send POST /api/zapp/generate"
  };
});

app.register(buildRoutes, { prefix: "/api/zapp" });


const start = async () => {
  try {
    await app.listen({ port: 3000 });
    console.log("⚡ ZStudio running on http://localhost:3000");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

start();