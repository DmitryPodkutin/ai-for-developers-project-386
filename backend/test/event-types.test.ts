import { describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";

describe("GET /api/event-types", () => {
  it("отдаёт список типов встреч по контракту TypeSpec", async () => {
    const app = buildApp();
    const res = await app.inject({ method: "GET", url: "/api/event-types" });

    expect(res.statusCode).toBe(200);
    expect(res.headers["content-type"]).toMatch(/^application\/json/);

    const eventTypes = res.json();
    expect(Array.isArray(eventTypes)).toBe(true);
    expect(eventTypes.length).toBeGreaterThan(0);
    for (const eventType of eventTypes) {
      expect(eventType).toMatchObject({
        id: expect.any(String),
        title: expect.any(String),
        description: expect.any(String),
        durationMinutes: expect.any(Number),
      });
    }
    await app.close();
  });
});
