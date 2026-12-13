import Fastify from "fastify";
import { createEventTypeStore, registerEventTypesRoutes } from "./routes/event-types.js";
import { registerAvailabilityRoutes } from "./routes/availability.js";
import { createBookingStore, registerBookingsRoutes } from "./routes/bookings.js";
import { registerMeetingsRoutes } from "./routes/meetings.js";
import type { ClockOptions } from "./clock.js";

export function buildApp(options: ClockOptions = {}) {
  const app = Fastify({
    logger: true,
  });

  app.get("/api/health", async () => {
    return { status: "ok" };
  });

  const eventTypes = createEventTypeStore();
  const bookings = createBookingStore();
  registerEventTypesRoutes(app, eventTypes);
  registerAvailabilityRoutes(app, eventTypes, bookings, options);
  registerBookingsRoutes(app, eventTypes, bookings, options);
  registerMeetingsRoutes(app, eventTypes, bookings, options);

  return app;
}
