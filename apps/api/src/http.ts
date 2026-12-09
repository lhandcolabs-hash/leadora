import { apiErrors, type ErrorCode } from "@leadora/core";
import type { Context, MiddlewareHandler } from "hono";

export function failure(context: Context, code: ErrorCode) {
  const { message, status } = apiErrors[code];
  return context.json({ error: { code, message } }, status);
}

export const protectRequest: MiddlewareHandler = async (context, next) => {
  context.header("Cache-Control", "no-store");
  context.header("X-Content-Type-Options", "nosniff");
  context.header("Referrer-Policy", "no-referrer");
  context.header(
    "Permissions-Policy",
    "camera=(), geolocation=(), microphone=()",
  );
  context.header(
    "Content-Security-Policy",
    "default-src 'none'; frame-ancestors 'none'",
  );
  const request = context.req.raw;
  const origin = request.headers.get("origin");
  if (origin !== null && origin !== new URL(request.url).origin) {
    return failure(context, "origin_denied");
  }
  // Phase 01 accepts no request payloads. Reject streams before reading bytes.
  const length = request.headers.get("content-length");
  if (request.body !== null || (length !== null && length !== "0")) {
    return failure(context, "body_not_allowed");
  }
  await next();
};

export const logOutcome: MiddlewareHandler = async (context, next) => {
  await next();
  // Allowlisted fields only. No URL, header, binding, payload or exception text.
  console.info(
    JSON.stringify({ event: "api.request", status: context.res.status }),
  );
};
