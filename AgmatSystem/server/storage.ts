// Import the schema and types from shared schema
import { 
  User, InsertUser, Child, InsertChild, Attendance, InsertAttendance, 
  MedicalRecord, InsertMedicalRecord, NutritionMenu, InsertNutritionMenu, 
  FoodStock, InsertFoodStock, Invoice, InsertInvoice, Helper, InsertHelper,
  users, children, attendance, medicalRecords, nutritionMenus, foodStocks, invoices, helpers
} from "@shared/schema";

// Import database connection and utilities
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, user: Partial<InsertUser>): Promise<User | undefined>;
  deleteUser(id: number): Promise<boolean>;
  
  // Children
  getChild(id: number): Promise<Child | undefined>;
  getAllChildren(): Promise<Child[]>;
  createChild(child: InsertChild): Promise<Child>;
  updateChild(id: number, child: Partial<InsertChild>): Promise<Child | undefined>;
  deleteChild(id: number): Promise<boolean>;
  
  // Attendance
  getAttendance(id: number): Promise<Attendance | undefined>;
  getAttendanceByChildAndDate(childId: number, date: Date): Promise<Attendance | undefined>;
  getAttendanceByChild(childId: number): Promise<Attendance[]>;
  getAttendanceByDate(date: Date): Promise<Attendance[]>;
  getAllAttendance(): Promise<Attendance[]>;
  createAttendance(attendance: InsertAttendance): Promise<Attendance>;
  updateAttendance(id: number, attendance: Partial<InsertAttendance>): Promise<Attendance | undefined>;
  deleteAttendance(id: number): Promise<boolean>;
  
  // Medical Records
  getMedicalRecord(id: number): Promise<MedicalRecord | undefined>;
  getMedicalRecordsByChild(childId: number): Promise<MedicalRecord[]>;
  getAllMedicalRecords(): Promise<MedicalRecord[]>;
  createMedicalRecord(record: InsertMedicalRecord): Promise<MedicalRecord>;
  updateMedicalRecord(id: number, record: Partial<InsertMedicalRecord>): Promise<MedicalRecord | undefined>;
  deleteMedicalRecord(id: number): Promise<boolean>;
  
  // Nutrition Menus
  getNutritionMenu(id: number): Promise<NutritionMenu | undefined>;
  getAllNutritionMenus(): Promise<NutritionMenu[]>;
  createNutritionMenu(menu: InsertNutritionMenu): Promise<NutritionMenu>;
  updateNutritionMenu(id: number, menu: Partial<InsertNutritionMenu>): Promise<NutritionMenu | undefined>;
  deleteNutritionMenu(id: number): Promise<boolean>;
  
  // Food Stocks
  getFoodStock(id: number): Promise<FoodStock | undefined>;
  getAllFoodStocks(): Promise<FoodStock[]>;
  createFoodStock(stock: InsertFoodStock): Promise<FoodStock>;
  updateFoodStock(id: number, stock: Partial<InsertFoodStock>): Promise<FoodStock | undefined>;
  deleteFoodStock(id: number): Promise<boolean>;
  
  // Invoices
  getInvoice(id: number): Promise<Invoice | undefined>;
  getInvoiceByNumber(invoiceNumber: string): Promise<Invoice | undefined>;
  getAllInvoices(): Promise<Invoice[]>;
  createInvoice(invoice: InsertInvoice): Promise<Invoice>;
  updateInvoice(id: number, invoice: Partial<InsertInvoice>): Promise<Invoice | undefined>;
  deleteInvoice(id: number): Promise<boolean>;
  
  // Helpers
  getHelper(id: number): Promise<Helper | undefined>;
  getAllHelpers(): Promise<Helper[]>;
  createHelper(helper: InsertHelper): Promise<Helper>;
  updateHelper(id: number, helper: Partial<InsertHelper>): Promise<Helper | undefined>;
  deleteHelper(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  async createUser(user: InsertUser): Promise<User> {
    // Ensure role has a default value if not provided
    const userData = {
      ...user,
      role: user.role || 'worker'
    };
    
    const [createdUser] = await db.insert(users).values(userData).returning();
    return createdUser;
  }

  async updateUser(id: number, userData: Partial<InsertUser>): Promise<User | undefined> {
    const [updatedUser] = await db
      .update(users)
      .set(userData)
      .where(eq(users.id, id))
      .returning();
    return updatedUser;
  }

  async deleteUser(id: number): Promise<boolean> {
    await db.delete(users).where(eq(users.id, id));
    return true;
  }

  // Children
  async getChild(id: number): Promise<Child | undefined> {
    const [child] = await db.select().from(children).where(eq(children.id, id));
    return child;
  }

  async getAllChildren(): Promise<Child[]> {
    return await db.select().from(children);
  }

  async createChild(child: InsertChild): Promise<Child> {
    const [createdChild] = await db.insert(children).values(child).returning();
    return createdChild;
  }

  async updateChild(id: number, childData: Partial<InsertChild>): Promise<Child | undefined> {
    const [updatedChild] = await db
      .update(children)
      .set(childData)
      .where(eq(children.id, id))
      .returning();
    return updatedChild;
  }

  async deleteChild(id: number): Promise<boolean> {
    await db.delete(children).where(eq(children.id, id));
    return true;
  }

  // Attendance
  async getAttendance(id: number): Promise<Attendance | undefined> {
    const [attend] = await db.select().from(attendance).where(eq(attendance.id, id));
    return attend;
  }

  async getAttendanceByChildAndDate(childId: number, date: Date): Promise<Attendance | undefined> {
    const formattedDate = date instanceof Date ? date.toISOString().split('T')[0] : date;
    const [attend] = await db
      .select()
      .from(attendance)
      .where(and(
        eq(attendance.childId, childId),
        eq(attendance.date, formattedDate as any)
      ));
    return attend;
  }

  async getAttendanceByChild(childId: number): Promise<Attendance[]> {
    return await db
      .select()
      .from(attendance)
      .where(eq(attendance.childId, childId));
  }

  async getAttendanceByDate(date: Date): Promise<Attendance[]> {
    const formattedDate = date instanceof Date ? date.toISOString().split('T')[0] : date;
    return await db
      .select()
      .from(attendance)
      .where(eq(attendance.date, formattedDate as any));
  }

  async getAllAttendance(): Promise<Attendance[]> {
    return await db.select().from(attendance);
  }

  async createAttendance(attendanceRecord: InsertAttendance): Promise<Attendance> {
    const [createdAttendance] = await db.insert(attendance).values(attendanceRecord).returning();
    return createdAttendance;
  }

  async updateAttendance(id: number, attendanceData: Partial<InsertAttendance>): Promise<Attendance | undefined> {
    const [updatedAttendance] = await db
      .update(attendance)
      .set(attendanceData)
      .where(eq(attendance.id, id))
      .returning();
    return updatedAttendance;
  }

  async deleteAttendance(id: number): Promise<boolean> {
    await db.delete(attendance).where(eq(attendance.id, id));
    return true;
  }

  // Medical Records
  async getMedicalRecord(id: number): Promise<MedicalRecord | undefined> {
    const [record] = await db.select().from(medicalRecords).where(eq(medicalRecords.id, id));
    return record;
  }

  async getMedicalRecordsByChild(childId: number): Promise<MedicalRecord[]> {
    return await db
      .select()
      .from(medicalRecords)
      .where(eq(medicalRecords.childId, childId));
  }

  async getAllMedicalRecords(): Promise<MedicalRecord[]> {
    return await db.select().from(medicalRecords);
  }

  async createMedicalRecord(record: InsertMedicalRecord): Promise<MedicalRecord> {
    const [createdRecord] = await db.insert(medicalRecords).values(record).returning();
    return createdRecord;
  }

  async updateMedicalRecord(id: number, recordData: Partial<InsertMedicalRecord>): Promise<MedicalRecord | undefined> {
    const [updatedRecord] = await db
      .update(medicalRecords)
      .set(recordData)
      .where(eq(medicalRecords.id, id))
      .returning();
    return updatedRecord;
  }

  async deleteMedicalRecord(id: number): Promise<boolean> {
    await db.delete(medicalRecords).where(eq(medicalRecords.id, id));
    return true;
  }

  // Nutrition Menus
  async getNutritionMenu(id: number): Promise<NutritionMenu | undefined> {
    const [menu] = await db.select().from(nutritionMenus).where(eq(nutritionMenus.id, id));
    return menu;
  }

  async getAllNutritionMenus(): Promise<NutritionMenu[]> {
    return await db.select().from(nutritionMenus);
  }

  async createNutritionMenu(menu: InsertNutritionMenu): Promise<NutritionMenu> {
    const [createdMenu] = await db.insert(nutritionMenus).values(menu).returning();
    return createdMenu;
  }

  async updateNutritionMenu(id: number, menuData: Partial<InsertNutritionMenu>): Promise<NutritionMenu | undefined> {
    const [updatedMenu] = await db
      .update(nutritionMenus)
      .set(menuData)
      .where(eq(nutritionMenus.id, id))
      .returning();
    return updatedMenu;
  }

  async deleteNutritionMenu(id: number): Promise<boolean> {
    await db.delete(nutritionMenus).where(eq(nutritionMenus.id, id));
    return true;
  }

  // Food Stocks
  async getFoodStock(id: number): Promise<FoodStock | undefined> {
    const [stock] = await db.select().from(foodStocks).where(eq(foodStocks.id, id));
    return stock;
  }

  async getAllFoodStocks(): Promise<FoodStock[]> {
    return await db.select().from(foodStocks);
  }

  async createFoodStock(stock: InsertFoodStock): Promise<FoodStock> {
    const [createdStock] = await db.insert(foodStocks).values(stock).returning();
    return createdStock;
  }

  async updateFoodStock(id: number, stockData: Partial<InsertFoodStock>): Promise<FoodStock | undefined> {
    const [updatedStock] = await db
      .update(foodStocks)
      .set(stockData)
      .where(eq(foodStocks.id, id))
      .returning();
    return updatedStock;
  }

  async deleteFoodStock(id: number): Promise<boolean> {
    await db.delete(foodStocks).where(eq(foodStocks.id, id));
    return true;
  }

  // Invoices
  async getInvoice(id: number): Promise<Invoice | undefined> {
    const [invoice] = await db.select().from(invoices).where(eq(invoices.id, id));
    return invoice;
  }

  async getInvoiceByNumber(invoiceNumber: string): Promise<Invoice | undefined> {
    const [invoice] = await db.select().from(invoices).where(eq(invoices.invoiceNumber, invoiceNumber));
    return invoice;
  }

  async getAllInvoices(): Promise<Invoice[]> {
    return await db.select().from(invoices);
  }

  async createInvoice(invoice: InsertInvoice): Promise<Invoice> {
    const [createdInvoice] = await db.insert(invoices).values(invoice).returning();
    return createdInvoice;
  }

  async updateInvoice(id: number, invoiceData: Partial<InsertInvoice>): Promise<Invoice | undefined> {
    const [updatedInvoice] = await db
      .update(invoices)
      .set(invoiceData)
      .where(eq(invoices.id, id))
      .returning();
    return updatedInvoice;
  }

  async deleteInvoice(id: number): Promise<boolean> {
    await db.delete(invoices).where(eq(invoices.id, id));
    return true;
  }

  // Helpers
  async getHelper(id: number): Promise<Helper | undefined> {
    const [helper] = await db.select().from(helpers).where(eq(helpers.id, id));
    return helper;
  }

  async getAllHelpers(): Promise<Helper[]> {
    return await db.select().from(helpers);
  }

  async createHelper(helper: InsertHelper): Promise<Helper> {
    const [createdHelper] = await db.insert(helpers).values(helper).returning();
    return createdHelper;
  }

  async updateHelper(id: number, helperData: Partial<InsertHelper>): Promise<Helper | undefined> {
    const [updatedHelper] = await db
      .update(helpers)
      .set(helperData)
      .where(eq(helpers.id, id))
      .returning();
    return updatedHelper;
  }

  async deleteHelper(id: number): Promise<boolean> {
    await db.delete(helpers).where(eq(helpers.id, id));
    return true;
  }
}

export const storage = new DatabaseStorage();