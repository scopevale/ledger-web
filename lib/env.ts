export const BACKEND_URL =
  process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:8080";

export const DEFAULT_TARGET_BITS = Number(process.env.DEFAULT_TARGET_BITS ?? 20);
