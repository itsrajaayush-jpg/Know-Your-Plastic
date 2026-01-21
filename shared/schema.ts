import { pgTable, text, serial, integer, boolean, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

// Section 2: Types of Plastics (1-7)
export const plasticTypes = pgTable("plastic_types", {
  id: serial("id").primaryKey(),
  code: integer("code").notNull(), // 1-7
  name: text("name").notNull(), // PET, HDPE, etc.
  description: text("description").notNull(),
  commonProducts: text("common_products").array().notNull(),
  recyclability: text("recyclability").notNull(), // "Highly Recyclable", "Difficult to Recycle", etc.
  disposalMethod: text("disposal_method").notNull(),
});

// Section 3: Product Disposal Guide
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(), // "Water Bottle", "Wrapper"
  plasticTypeId: integer("plastic_type_id").references(() => plasticTypes.id),
  disposalSteps: text("disposal_steps").notNull(), // "Rinse, crush, bin"
  recyclable: boolean("recyclable").default(true),
});

// Section 4: Collection Centres for Map
export const collectionCentres = pgTable("collection_centres", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  latitude: doublePrecision("latitude").notNull(),
  longitude: doublePrecision("longitude").notNull(),
  type: text("type").notNull(), // "Recycling Centre", "Collection Point"
});

// Section 5: Learning Modules & FAQs
export const modules = pgTable("modules", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(), // "Basics", "Myths", "Action"
  order: integer("order").notNull(),
});

// Section 6: Success Stories
export const successStories = pgTable("success_stories", {
  id: serial("id").primaryKey(),
  userName: text("user_name").notNull(),
  story: text("story").notNull(),
  rating: integer("rating").notNull().default(5),
});

// === SCHEMAS ===
export const insertPlasticTypeSchema = createInsertSchema(plasticTypes);
export const insertProductSchema = createInsertSchema(products);
export const insertCollectionCentreSchema = createInsertSchema(collectionCentres);
export const insertModuleSchema = createInsertSchema(modules);
export const insertSuccessStorySchema = createInsertSchema(successStories);

// === TYPES ===
export type PlasticType = typeof plasticTypes.$inferSelect;
export type Product = typeof products.$inferSelect;
export type CollectionCentre = typeof collectionCentres.$inferSelect;
export type Module = typeof modules.$inferSelect;
export type SuccessStory = typeof successStories.$inferSelect;
export type InsertSuccessStory = z.infer<typeof insertSuccessStorySchema>;
