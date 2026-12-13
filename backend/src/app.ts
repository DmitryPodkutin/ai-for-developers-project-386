import Fastify from "fastify";
import { createEventTypeStore, registerEventTypesRoutes } from "./routes/event-types.js";
import { registerAvailabilityRoutes, type AvailabilityOptions } from "./routes/availability.js";
import { createBookingStore, registerBookingsRoutes } from "./routes/bookings.js";
import { registerMeetingsRoutes } from "./routes/meetings.js";

export function buildApp(availabilityOptions: AvailabilityOptions = {}) {
  const app = Fastify({
    logger: true,
  });

  app.get("/api/health", async () => {
    return { status: "ok" };
  });

  const eventTypes = createEventTypeStore();
  const bookings = createBookingStore();
  registerEventTypesRoutes(app, eventTypes);
  registerAvailabilityRoutes(app, eventTypes, bookings, availabilityOptions);
  registerBookingsRoutes(app, eventTypes, bookings, availabilityOptions);
  registerMeetingsRoutes(app, eventTypes, bookings, availabilityOptions);

  return app;
}
