import type { CorsOptions } from "cors";
import { env } from "#/config/env";

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (
      env.NODE_ENV === "development" ||
      !origin ||
      env.ALLOWED_ORIGINS?.includes(origin)
    ) {
      return callback(null, true);
    }
    return callback(new Error("Origem não permitida pelo CORS"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
} as const;
