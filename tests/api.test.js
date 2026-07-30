const request = require("supertest");
const app = require("../backend/server");

describe("GET /students/:id/permission", () => {
  test("returns active status", async () => {
    const response = await request(app).get("/students/65010001/permission");
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("active");
    expect(response.body.can_access).toBe(true);
  });

  test("returns suspended status", async () => {
    const response = await request(app).get("/students/65010002/permission");
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("suspended");
    expect(response.body.can_access).toBe(false);
  });

  test("returns not_found status", async () => {
    const response = await request(app).get("/students/65019999/permission");
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("not_found");
    expect(response.body.can_access).toBe(false);
  });

  test("returns 400 for invalid id", async () => {
    const response = await request(app).get("/students/abc/permission");
    expect(response.status).toBe(400);
    expect(response.body.error).toBe("invalid_id");
  });
});
