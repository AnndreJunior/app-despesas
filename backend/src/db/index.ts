import { drizzle } from "drizzle-orm/postgres";
import { env } from "#/config/env";
import { relations } from "#/db/schema";

export const db = drizzle(env.DATABASE_URL, { relations });
