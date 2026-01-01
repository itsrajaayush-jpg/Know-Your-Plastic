import { db } from "./db";
import {
  plasticTypes, products, collectionCentres, modules,
  type PlasticType, type Product, type CollectionCentre, type Module
} from "@shared/schema";
import { eq, ilike } from "drizzle-orm";

export interface IStorage {
  // Plastics
  getPlasticTypes(): Promise<PlasticType[]>;
  getPlasticType(id: number): Promise<PlasticType | undefined>;
  createPlasticType(pt: typeof plasticTypes.$inferInsert): Promise<PlasticType>;

  // Products
  getProducts(search?: string): Promise<(Product & { plasticType: PlasticType | null })[]>;
  createProduct(product: typeof products.$inferInsert): Promise<Product>;

  // Centres
  getCollectionCentres(city?: string): Promise<CollectionCentre[]>;
  createCollectionCentre(centre: typeof collectionCentres.$inferInsert): Promise<CollectionCentre>;

  // Modules
  getModules(): Promise<Module[]>;
  createModule(module: typeof modules.$inferInsert): Promise<Module>;
}

export class DatabaseStorage implements IStorage {
  async getPlasticTypes(): Promise<PlasticType[]> {
    return await db.select().from(plasticTypes).orderBy(plasticTypes.code);
  }

  async getPlasticType(id: number): Promise<PlasticType | undefined> {
    const [pt] = await db.select().from(plasticTypes).where(eq(plasticTypes.id, id));
    return pt;
  }

  async createPlasticType(pt: typeof plasticTypes.$inferInsert): Promise<PlasticType> {
    const [newPt] = await db.insert(plasticTypes).values(pt).returning();
    return newPt;
  }

  async getProducts(search?: string): Promise<(Product & { plasticType: PlasticType | null })[]> {
    const query = db.select({
      id: products.id,
      name: products.name,
      plasticTypeId: products.plasticTypeId,
      disposalSteps: products.disposalSteps,
      recyclable: products.recyclable,
      plasticType: plasticTypes
    })
    .from(products)
    .leftJoin(plasticTypes, eq(products.plasticTypeId, plasticTypes.id));

    if (search) {
      // Simple case-insensitive search
      return await query.where(ilike(products.name, `%${search}%`));
    }
    return await query;
  }

  async createProduct(product: typeof products.$inferInsert): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async getCollectionCentres(city?: string): Promise<CollectionCentre[]> {
    let query = db.select().from(collectionCentres);
    if (city) {
      query = query.where(ilike(collectionCentres.city, `%${city}%`));
    }
    return await query;
  }

  async createCollectionCentre(centre: typeof collectionCentres.$inferInsert): Promise<CollectionCentre> {
    const [newCentre] = await db.insert(collectionCentres).values(centre).returning();
    return newCentre;
  }

  async getModules(): Promise<Module[]> {
    return await db.select().from(modules).orderBy(modules.order);
  }

  async createModule(module: typeof modules.$inferInsert): Promise<Module> {
    const [newModule] = await db.insert(modules).values(module).returning();
    return newModule;
  }
}

export const storage = new DatabaseStorage();
