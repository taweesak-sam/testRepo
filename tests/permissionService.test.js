const { getPermission, isValidStudentId } = require("../backend/permissionService");

describe("permissionService", () => {
  test("validates student id format", () => {
    expect(isValidStudentId("65010001")).toBe(true);
    expect(isValidStudentId("65A10001")).toBe(false);
    expect(isValidStudentId("123")).toBe(false);
  });

  test("returns active permission", () => {
    const result = getPermission("65010001");
    expect(result.ok).toBe(true);
    expect(result.result.status).toBe("active");
    expect(result.result.can_access).toBe(true);
  });

  test("returns suspended permission", () => {
    const result = getPermission("65010002");
    expect(result.ok).toBe(true);
    expect(result.result.status).toBe("suspended");
    expect(result.result.can_access).toBe(false);
    expect(result.result.reason).toBeDefined();
  });

  test("returns not_found for unknown student", () => {
    const result = getPermission("65019999");
    expect(result.ok).toBe(true);
    expect(result.result.status).toBe("not_found");
    expect(result.result.can_access).toBe(false);
  });

  test("returns invalid_id error", () => {
    const result = getPermission("abc");
    expect(result.ok).toBe(false);
    expect(result.error).toBe("invalid_id");
  });
});
