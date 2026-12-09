import type { HealthResponse } from "@leadora/core";
import { Hono } from "hono";
import { z } from "zod";
import { failure, logOutcome, protectRequest } from "./http";

const environment = z.object({ APP_ENV: z.literal("local") });
const app = new Hono<{ Bindings: { APP_ENV?: string } }>();

app.use("*", logOutcome, protectRequest);
app.onError((_error, context) => failure(context, "internal_error"));
app.notFound((context) => failure(context, "not_found"));
app.get("/api/health", (context) => {
  if (!environment.safeParse(context.env).success) {
    return failure(context, "invalid_configuration");
  }
  return context.json({
    data: { status: "ok", service: "leadora-api" },
  } satisfies HealthResponse);
});
export default app;
