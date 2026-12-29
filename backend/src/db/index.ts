import { drizzle } from "drizzle-orm/postgres";
import { env } from "#/config/env";

export const db = drizzle(env.DATABASE_URL);
