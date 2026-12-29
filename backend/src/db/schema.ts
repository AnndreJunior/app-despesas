import * as p from "drizzle-orm/pg-core";
import { defineRelations } from "drizzle-orm";

export const users = p.pgTable(
  "users",
  {
    id: p.uuid().primaryKey().notNull(),
    email: p.text().notNull(),
    passwordHash: p.text("password_hash").notNull(),
    name: p.text().notNull(),
  },
  (table) => [p.uniqueIndex("email_idx").on(table.email)],
);

export const categories = p.pgTable("categories", {
  id: p.uuid().primaryKey().notNull(),
  userId: p
    .uuid("user_id")
    .notNull()
    .references(() => users.id),
  name: p.text().notNull(),
});

export const expenses = p.pgTable("expenses", {
  id: p.uuid().primaryKey().notNull(),
  userId: p
    .uuid("user_id")
    .notNull()
    .references(() => users.id),
  categoryId: p.uuid("category_id").references(() => categories.id),
  name: p.text().notNull(),
  value: p.decimal({ precision: 4, scale: 2 }).notNull(),
  date: p.date().notNull(),
});

export const relations = defineRelations(
  { users, categories, expenses },
  (r) => ({
    users: {
      categories: r.many.categories(),
      expenses: r.many.expenses(),
    },
    categories: {
      user: r.one.users({
        from: r.categories.userId,
        to: r.users.id,
      }),
      expenses: r.many.expenses(),
    },
    expenses: {
      user: r.one.users({
        from: r.expenses.userId,
        to: r.users.id,
      }),
      category: r.one.categories({
        from: r.expenses.categoryId,
        to: r.categories.id,
      }),
    },
  }),
);
