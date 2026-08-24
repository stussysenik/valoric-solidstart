import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const documents = sqliteTable("documents", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  data: text("data").notNull(), // canonical JSON
  created: integer("created").notNull(),
  updated: integer("updated").notNull(),
});

export const events = sqliteTable("events", {
  id: text("id").primaryKey(),
  docId: text("docId")
    .notNull()
    .references(() => documents.id),
  parent: text("parent"),
  op: text("op").notNull(), // JSON-encoded Op
  ts: integer("ts").notNull(),
  hash: text("hash").notNull(),
});

export const versions = sqliteTable("versions", {
  id: text("id").primaryKey(),
  docId: text("docId")
    .notNull()
    .references(() => documents.id),
  parent: text("parent"),
  hash: text("hash").notNull(),
  ts: integer("ts").notNull(),
});
