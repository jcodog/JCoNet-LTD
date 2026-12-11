import { pgTable, text, varchar, boolean, timestamp, index } from "drizzle-orm/pg-core";

export const highlights = pgTable("product_highlights", {
  product: text("product", { enum: ["codstats", "cleo"] }).primaryKey(),
  message: varchar("message", { length: 160 }).notNull(),
  published: boolean("published").notNull().default(false),
});

const dates = () => ({
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("emailVerified").default(false).notNull(),
  image: text("image"),
  ...dates(),
});

const userId = () => text("userId").notNull().references(() => user.id, { onDelete: "cascade" });

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  userId: userId(),
  token: text("token").notNull().unique(),
  expiresAt: timestamp("expiresAt").notNull(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  ...dates(),
}, (t) => [index("session_user_idx").on(t.userId)]);

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  userId: userId(),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
  refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
  scope: text("scope"),
  password: text("password"),
  ...dates(),
}, (t) => [index("account_user_idx").on(t.userId)]);

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  ...dates(),
}, (t) => [index("verification_identifier_idx").on(t.identifier)]);
