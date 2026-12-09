import { describe, expect, it, vi } from "vitest";
import app from "./index";

describe("local Worker health", () => {
  it("returns only the liveness contract", async () => {
    const response = await app.request("/api/health", {}, { APP_ENV: "local" });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      data: { status: "ok", service: "leadora-api" },
    });
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("x-content-type-options")).toBe("nosniff");
    expect(response.headers.get("permissions-policy")).toBe(
      "camera=(), geolocation=(), microphone=()",
    );
    expect(response.headers.get("access-control-allow-origin")).toBeNull();
  });

  it.each([{}, { APP_ENV: "invalid-test-fixture" }])(
    "fails closed for invalid configuration",
    async (env) => {
      const response = await app.request("/api/health", {}, env);
      expect(response.status).toBe(503);
      expect(await response.json()).toEqual({
        error: {
          code: "invalid_configuration",
          message: "Service unavailable",
        },
      });
    },
  );

  it.each([
    ["POST", "/api/health"],
    ["GET", "/api/leads"],
  ])("declines %s %s", async (method, path) => {
    const response = await app.request(path, { method }, { APP_ENV: "local" });
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({
      error: { code: "not_found", message: "Not found" },
    });
  });
});

describe("HTTP boundary", () => {
  it.each(["https://other.example", "null"])(
    "rejects foreign origin %s",
    async (origin) => {
      const response = await app.request(
        "/api/health",
        { headers: { origin } },
        { APP_ENV: "local" },
      );
      expect(response.status).toBe(403);
      expect(response.headers.get("access-control-allow-origin")).toBeNull();
      expect(response.headers.get("referrer-policy")).toBe("no-referrer");
    },
  );

  it("accepts a same-origin read", async () => {
    const response = await app.request(
      "http://localhost/api/health",
      { headers: { origin: "http://localhost" } },
      { APP_ENV: "local" },
    );
    expect(response.status).toBe(200);
  });

  it.each([
    { method: "POST", body: "test fixture" },
    { method: "POST", headers: { "content-length": "999" } },
  ])("rejects request bodies", async (init) => {
    const response = await app.request("/api/health", init, {
      APP_ENV: "local",
    });
    expect(response.status).toBe(413);
    expect(await response.json()).toEqual({
      error: { code: "body_not_allowed", message: "Request body not allowed" },
    });
  });

  it("returns a generic error and logs only a fixed event and status", async () => {
    const log = vi.spyOn(console, "info").mockImplementation(() => {});
    try {
      const request = new Request(
        "http://localhost/api/health?fixture=private-test-value",
        { headers: { authorization: "private-test-header" } },
      );
      const testBindings = {
        get APP_ENV(): string {
          throw new Error("private-test-error");
        },
      };
      const response = await app.fetch(request, testBindings);
      expect(response.status).toBe(500);
      expect(await response.json()).toEqual({
        error: { code: "internal_error", message: "Internal error" },
      });
      expect(response.headers.get("content-security-policy")).toContain(
        "frame-ancestors 'none'",
      );
      expect(log.mock.calls).toEqual([
        [JSON.stringify({ event: "api.request", status: 500 })],
      ]);
    } finally {
      log.mockRestore();
    }
  });
});
