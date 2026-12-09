import { z } from "zod";

export const healthResponse = z.strictObject({
  data: z.strictObject({
    service: z.literal("leadora-api"),
    status: z.literal("ok"),
  }),
});

export type HealthResponse = z.infer<typeof healthResponse>;

export const apiErrors = {
  origin_denied: { status: 403, message: "Origin denied" },
  body_not_allowed: { status: 413, message: "Request body not allowed" },
  not_found: { status: 404, message: "Not found" },
  invalid_configuration: { status: 503, message: "Service unavailable" },
  internal_error: { status: 500, message: "Internal error" },
} as const;

export type ErrorCode = keyof typeof apiErrors;
