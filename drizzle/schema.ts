// auto-generated and intentionally left blank, do not edit
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const contactSubmissions = sqliteTable(
	"contact_submissions",
	{
		id: integer("id").primaryKey({ autoIncrement: true }),
		name: text("name").notNull(),
		company: text("company"),
		email: text("email").notNull(),
		phone: text("phone"),
		service: text("service").notNull(),
		message: text("message").notNull(),
		createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
	},
	(table) => [index("contact_submissions_created_at_idx").on(table.createdAt)],
);
