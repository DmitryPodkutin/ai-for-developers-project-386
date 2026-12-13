import Fastify from "fastify";
import { registerEventTypesRoutes } from "./routes/event-types.js";

export function buildApp() {
  const app = Fastify({
    logger: true,
  });

  app.get("/api/health", async () => {
    return { status: "ok" };
  });

  registerEventTypesRoutes(app);

  return app;
}
