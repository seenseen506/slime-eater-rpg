import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const leaderboard = sqliteTable("leaderboard", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  mode: integer("mode").notNull(), // 1 = Endless, 4 = Daily, 0 = Adventure, 5 = Nightmare
  day: text("day").notNull(),
  player: text("player").notNull(),
  path: integer("path").notNull(),
  secondary: integer("secondary").notNull().default(-1),
  score: integer("score").notNull(),
  floor: integer("floor").notNull(),
  ascension: integer("ascension").notNull().default(0),
  seed: integer("seed").notNull().default(0),
  createdAt: integer("created_at").notNull(),
});

export type LeaderboardRow = typeof leaderboard.$inferSelect;
