import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Plastics
  app.get(api.plastics.list.path, async (_req, res) => {
    const result = await storage.getPlasticTypes();
    res.json(result);
  });

  app.get(api.plastics.get.path, async (req, res) => {
    const result = await storage.getPlasticType(Number(req.params.id));
    if (!result) return res.status(404).json({ message: "Not found" });
    res.json(result);
  });

  // Products
  app.get(api.products.list.path, async (req, res) => {
    const search = req.query.search as string | undefined;
    const result = await storage.getProducts(search);
    res.json(result);
  });

  // Centres
  app.get(api.centres.list.path, async (req, res) => {
    const city = req.query.city as string | undefined;
    const result = await storage.getCollectionCentres(city);
    res.json(result);
  });

  // Modules
  app.get(api.modules.list.path, async (_req, res) => {
    const result = await storage.getModules();
    res.json(result);
  });

  // Success Stories
  app.get("/api/success-stories", async (_req, res) => {
    const result = await storage.getSuccessStories();
    res.json(result);
  });

  app.post("/api/success-stories", async (req, res) => {
    const result = await storage.createSuccessStory(req.body);
    res.json(result);
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingPlastics = await storage.getPlasticTypes();
  if (existingPlastics.length > 0) return;

  console.log("Seeding database...");

  // 1. Plastic Types
  const plastics = [
    { code: 1, name: "PET", description: "Polyethylene Terephthalate - Clear, tough, and solvent resistant.", commonProducts: ["Water bottles", "Soft drink bottles", "Food jars"], recyclability: "Highly Recyclable", disposalMethod: "Empty, rinse, crush, and place in the recycling bin." },
    { code: 2, name: "HDPE", description: "High-Density Polyethylene - Stiff plastic used for robust containers.", commonProducts: ["Milk jugs", "Shampoo bottles", "Detergent bottles"], recyclability: "Widely Recycled", disposalMethod: "Rinse and recycle. Caps can usually be left on." },
    { code: 3, name: "PVC", description: "Polyvinyl Chloride - Versatile but difficult to recycle.", commonProducts: ["Pipes", "Cable insulation", "Medical tubing"], recyclability: "Hard to Recycle", disposalMethod: "Check local specialist facilities. Do not put in home recycling." },
    { code: 4, name: "LDPE", description: "Low-Density Polyethylene - Flexible plastic often used in bags.", commonProducts: ["Shopping bags", "Squeezable bottles", "Bread bags"], recyclability: "Recyclable at Store Drop-offs", disposalMethod: "Return to grocery store collection points. Do not put in curbside bin." },
    { code: 5, name: "PP", description: "Polypropylene - Tough and heat resistant.", commonProducts: ["Yogurt containers", "Straws", "Bottle caps"], recyclability: "Widely Recycled", disposalMethod: "Rinse and place in recycling bin." },
    { code: 6, name: "PS", description: "Polystyrene - Lightweight but bulky (Styrofoam).", commonProducts: ["Disposable cups", "Takeout containers", "Packing peanuts"], recyclability: "Difficult to Recycle", disposalMethod: "Avoid if possible. Dispose in general waste unless specialized collection exists." },
    { code: 7, name: "Other", description: "Miscellaneous plastics (Bioplastics, Polycarbonate, etc.)", commonProducts: ["Baby bottles", "CDs", "Medical storage"], recyclability: "Varies", disposalMethod: "Check packaging. Usually general waste." }
  ];

  const createdPlastics = [];
  for (const p of plastics) {
    createdPlastics.push(await storage.createPlasticType(p));
  }

  // 2. Products (mapped to plastic types)
  const productsList = [
    { name: "Water Bottle", plasticTypeIndex: 0, disposalSteps: "Empty, crush, recycle." },
    { name: "Soda Bottle", plasticTypeIndex: 0, disposalSteps: "Empty, crush, recycle." },
    { name: "Milk Jug", plasticTypeIndex: 1, disposalSteps: "Rinse, cap on, recycle." },
    { name: "Shampoo Bottle", plasticTypeIndex: 1, disposalSteps: "Rinse, recycle." },
    { name: "Plastic Bag", plasticTypeIndex: 3, disposalSteps: "Bundle and drop off at grocery store." },
    { name: "Yogurt Cup", plasticTypeIndex: 4, disposalSteps: "Rinse, recycle." },
    { name: "Straw", plasticTypeIndex: 4, disposalSteps: "Dispose in general waste (often too small to recycle)." },
    { name: "Styrofoam Cup", plasticTypeIndex: 5, disposalSteps: "General waste." },
    { name: "Bubble Wrap", plasticTypeIndex: 3, disposalSteps: "Store drop-off with bags." },
  ];

  for (const p of productsList) {
    if (createdPlastics[p.plasticTypeIndex]) {
      await storage.createProduct({
        name: p.name,
        plasticTypeId: createdPlastics[p.plasticTypeIndex].id,
        disposalSteps: p.disposalSteps,
        recyclable: true
      });
    }
  }

  // 3. Collection Centres (Sample Data)
  const centres = [
    { name: "City Recycling Center", address: "123 Green St", city: "Metropolis", latitude: 40.7128, longitude: -74.0060, type: "Recycling Centre" },
    { name: "Community Drop-off", address: "456 Eco Lane", city: "Metropolis", latitude: 40.7580, longitude: -73.9855, type: "Collection Point" },
    { name: "Westside Recovery", address: "789 Waste Way", city: "Gotham", latitude: 34.0522, longitude: -118.2437, type: "Recycling Centre" },
    { name: "Bengaluru Recycling Hub", address: "MG Road", city: "Bengaluru", latitude: 12.9716, longitude: 77.5946, type: "Recycling Centre" },
    { name: "Indiranagar Collection Point", address: "100 Feet Rd", city: "Bengaluru", latitude: 12.9784, longitude: 77.6408, type: "Collection Point" },
    { name: "Jayanagar Waste Recovery", address: "4th Block", city: "Bengaluru", latitude: 12.9298, longitude: 77.5809, type: "Recycling Centre" }
  ];

  for (const c of centres) {
    await storage.createCollectionCentre(c);
  }

  // 4. Learning Modules
  const learningModules = [
    { title: "What is Plastic?", content: "Plastic is a synthetic material made from a wide range of organic polymers...", category: "Basics", order: 1 },
    { title: "Why Segregate?", content: "Segregation prevents contamination, ensuring recyclable materials can actually be processed...", category: "Basics", order: 2 },
    { title: "Myth: Crushing Bottles", content: "Yes, you should crush bottles! It saves space in trucks and bins, making transport more efficient.", category: "Myths", order: 3 },
    { title: "Paper vs Plastic Straws", content: "Paper straws decompose, unlike plastic. However, reusable metal or silicone straws are the best option.", category: "Myths", order: 4 },
    { title: "Reduce & Reuse", content: "The best way to manage waste is not to create it. Bring your own bag, bottle, and cup.", category: "Action", order: 5 },
  ];

  for (const m of learningModules) {
    await storage.createModule(m);
  }

  console.log("Seeding complete.");
}
