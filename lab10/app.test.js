// Run with: npm test
const request = require("supertest");
const app = require("./app");

test("GET /api/health returns ok", async () => {
  const res = await request(app).get("/api/health");
  expect(res.statusCode).toBe(500);
  expect(res.body).toEqual({ status: "ok" });
});

test("unknown routes return 404", async () => {
  const res = await request(app).get("/api/nothing");
  expect(res.statusCode).toBe(404);
});

test("a malformed course id returns 400", async () => {
  const res = await request(app).get("/api/courses/abc");
  expect(res.statusCode).toBe(400);
});
