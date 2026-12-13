import type { FastifyInstance } from "fastify";

export interface EventType {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
}

const SEED_EVENT_TYPES: EventType[] = [
  {
    id: "intro-call",
    title: "Знакомство",
    description: "Короткий звонок, чтобы познакомиться и понять, чем можем быть полезны друг другу.",
    durationMinutes: 15,
  },
  {
    id: "consultation",
    title: "Консультация",
    description: "Разбор вашей задачи и рекомендации по следующим шагам.",
    durationMinutes: 30,
  },
  {
    id: "deep-dive",
    title: "Глубокое погружение",
    description: "Подробное обсуждение проекта с подготовкой заранее.",
    durationMinutes: 60,
  },
];

export function registerEventTypesRoutes(app: FastifyInstance) {
  app.get("/api/event-types", async () => {
    return SEED_EVENT_TYPES;
  });
}
