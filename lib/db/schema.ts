import { pgTable, uuid, text, jsonb, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  gender: text("gender"),
  batch: text("batch"),
  phoneNumber: text("phone_number"),
  preferences: jsonb("preferences").$type<string[]>(), // Array of team IDs
  createdAt: timestamp("created_at").defaultNow(),
});

export const responses = pgTable("responses", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  teamId: text("team_id").notNull(),
  answers: jsonb("answers").notNull(), // Structure depends on questionnaire
  createdAt: timestamp("created_at").defaultNow(),
});
