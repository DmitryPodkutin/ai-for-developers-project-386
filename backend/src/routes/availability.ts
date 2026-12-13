import type { FastifyInstance } from "fastify";
import { computeAvailableSlots } from "../availability.js";
import type { EventTypeStore } from "./event-types.js";

export interface AvailabilityOptions {
  /**
   * Текущий момент времени; инжектится в тестах.
   */
  now?: () => Date;
}

export function registerAvailabilityRoutes(
  app: FastifyInstance,
  store: EventTypeStore,
  options: AvailabilityOptions = {},
) {
  app.get("/api/event-types/:id/availability", async (request, reply) => {
    const { id } = request.params as { id: string };
    const eventType = store.find(id);
    if (eventType === undefined) {
      return reply.status(404).send({ message: `Тип встречи ${id} не найден` });
    }

    // Бронирований пока нет; когда появятся, они будут переданы сюда
    // и вычтены из окна записи внутри computeAvailableSlots.
    return computeAvailableSlots(eventType.durationMinutes, { now: options.now });
  });
}
