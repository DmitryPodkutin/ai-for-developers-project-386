import Fastify from "fastify";
import { createEventTypeStore } from "./routes/event-types.js";
import { registerAvailabilityRoutes, type AvailabilityOptions } from "./routes/availability.js";
import { registerEventTypesRoutes } from "./routes/event-types.js";

export function buildApp(availabilityOptions: AvailabilityOptions = {}) {
  const app = Fastify({
    logger: true,
  });

  app.get("/api/health", async () => {
    return { status: "ok" };
  });

  const eventTypes = createEventTypeStore();
  registerEventTypesRoutes(app, eventTypes);
  registerAvailabilityRoutes(app, eventTypes, availabilityOptions);

  return app;
}
