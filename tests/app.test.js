const request = require("supertest");
const app = require("../app");

describe("API", () => {
  test("GET /health returns ok", async () => {
    const res = await request(app).get("/health");

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("GET /sum adds two numbers", async () => {
    const res = await request(app).get("/sum?a=2&b=3");

    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(5);
  });

  test("GET /sum rejects invalid input", async () => {
    const res = await request(app).get("/sum?a=x&b=3");

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe("a and b must be numbers");
  });
});
