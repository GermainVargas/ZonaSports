import { type User, type InsertUser, type Product, type InsertProduct, type GalleryImage, type InsertGalleryImage, type Contact, type InsertContact, type Analytics } from "@shared/schema";
import { randomUUID } from "crypto";
import session from "express-session";
import createMemoryStore from "memorystore";

const MemoryStore = createMemoryStore(session);

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  getAllGalleryImages(): Promise<GalleryImage[]>;
  createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage>;
  deleteGalleryImage(id: string): Promise<boolean>;
  
  getAllContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
  
  getAnalyticsByDate(date: string): Promise<Analytics | undefined>;
  incrementVisits(date: string): Promise<Analytics>;
  getTotalVisits(): Promise<number>;
  
  sessionStore: any;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private galleryImages: Map<string, GalleryImage>;
  private contacts: Map<string, Contact>;
  private analytics: Map<string, Analytics>;
  sessionStore: any;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.galleryImages = new Map();
    this.contacts = new Map();
    this.analytics = new Map();
    
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000,
    });

    // Create default admin user
    this.createDefaultAdmin();
    this.createSampleProducts();
  }

  private async createDefaultAdmin() {
    const adminUser: User = {
      id: randomUUID(),
      username: "admin",
      password: "$admin$", // This will be hashed in auth.ts
      isAdmin: true,
    };
    this.users.set(adminUser.id, adminUser);
  }

  private async createSampleProducts() {
    const sampleProducts: InsertProduct[] = [
      {
        name: "Nike Air Max 270",
        description: "Comodidad y estilo para el día a día",
        price: "149.99",
        category: "Tenis",
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        isNew: true,
        isOnSale: false,
      },
      {
        name: "Conjunto Deportivo Pro",
        description: "Set completo para entrenamientos intensos",
        price: "89.99",
        category: "Ropa",
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        isNew: false,
        isOnSale: true,
        originalPrice: "119.99",
      },
      {
        name: "Gorra Athletic Pro",
        description: "Protección solar con estilo deportivo",
        price: "29.99",
        category: "Accesorios",
        imageUrl: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        isNew: false,
        isOnSale: false,
      },
      {
        name: "Mochila SportMax",
        description: "Capacidad de 35L para todos tus equipos",
        price: "79.99",
        category: "Bolsas",
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        isNew: false,
        isOnSale: false,
      },
    ];

    for (const product of sampleProducts) {
      await this.createProduct(product);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, isAdmin: false };
    this.users.set(id, user);
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct,
      id,
      isNew: insertProduct.isNew || false,
      isOnSale: insertProduct.isOnSale || false,
      originalPrice: insertProduct.originalPrice || null,
      createdAt: new Date() 
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updateData: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;
    
    const updated: Product = { ...existing, ...updateData };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  async getAllGalleryImages(): Promise<GalleryImage[]> {
    return Array.from(this.galleryImages.values()).sort((a, b) => 
      new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
  }

  async createGalleryImage(insertImage: InsertGalleryImage): Promise<GalleryImage> {
    const id = randomUUID();
    const image: GalleryImage = { 
      ...insertImage, 
      id, 
      uploadedAt: new Date() 
    };
    this.galleryImages.set(id, image);
    return image;
  }

  async deleteGalleryImage(id: string): Promise<boolean> {
    return this.galleryImages.delete(id);
  }

  async getAllContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id, 
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getAnalyticsByDate(date: string): Promise<Analytics | undefined> {
    return this.analytics.get(date);
  }

  async incrementVisits(date: string): Promise<Analytics> {
    const existing = this.analytics.get(date);
    if (existing) {
      existing.visits += 1;
      existing.updatedAt = new Date();
      this.analytics.set(date, existing);
      return existing;
    } else {
      const newAnalytics: Analytics = {
        id: randomUUID(),
        date,
        visits: 1,
        updatedAt: new Date(),
      };
      this.analytics.set(date, newAnalytics);
      return newAnalytics;
    }
  }

  async getTotalVisits(): Promise<number> {
    return Array.from(this.analytics.values()).reduce((total, analytics) => total + analytics.visits, 0);
  }
}

export const storage = new MemStorage();
