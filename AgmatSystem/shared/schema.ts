import { pgTable, text, serial, integer, boolean, date, timestamp, doublePrecision } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User model
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull().unique(),
  role: text("role").notNull().default("worker"), // admin, worker
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const usersRelations = relations(users, ({ many }) => ({
  nutritionMenus: many(nutritionMenus),
}));

// Children model
export const children = pgTable("children", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  age: integer("age").notNull(),
  gender: text("gender").notNull(),
  dateOfBirth: date("date_of_birth").notNull(),
  height: doublePrecision("height").notNull(), // in cm
  weight: doublePrecision("weight").notNull(), // in kg
  parentName: text("parent_name").notNull(),
  contactNumber: text("contact_number").notNull(),
  address: text("address").notNull(),
  registrationDate: timestamp("registration_date").notNull().defaultNow(),
});

export const insertChildSchema = createInsertSchema(children).omit({
  id: true,
  registrationDate: true,
});

export const childrenRelations = relations(children, ({ many }) => ({
  attendance: many(attendance),
  medicalRecords: many(medicalRecords),
}));

// Attendance model
export const attendance = pgTable("attendance", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull(),
  date: date("date").notNull(),
  present: boolean("present").notNull(),
  remarks: text("remarks"),
});

export const insertAttendanceSchema = createInsertSchema(attendance).omit({
  id: true,
});

export const attendanceRelations = relations(attendance, ({ one }) => ({
  child: one(children, {
    fields: [attendance.childId],
    references: [children.id],
  }),
}));

// Medical records model
export const medicalRecords = pgTable("medical_records", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull(),
  date: date("date").notNull(),
  vaccinationName: text("vaccination_name"),
  illness: text("illness"),
  treatment: text("treatment"),
  doctorName: text("doctor_name"),
  nextVisitDate: date("next_visit_date"),
  remarks: text("remarks"),
});

export const insertMedicalRecordSchema = createInsertSchema(medicalRecords).omit({
  id: true,
});

export const medicalRecordsRelations = relations(medicalRecords, ({ one }) => ({
  child: one(children, {
    fields: [medicalRecords.childId],
    references: [children.id],
  }),
}));

// Nutrition menu model
export const nutritionMenus = pgTable("nutrition_menus", {
  id: serial("id").primaryKey(),
  weekStartDate: date("week_start_date").notNull(),
  weekEndDate: date("week_end_date").notNull(),
  monday: text("monday").notNull(),
  tuesday: text("tuesday").notNull(),
  wednesday: text("wednesday").notNull(),
  thursday: text("thursday").notNull(),
  friday: text("friday").notNull(),
  saturday: text("saturday").notNull(),
  sunday: text("sunday").notNull(),
  createdBy: integer("created_by").notNull(),
});

export const insertNutritionMenuSchema = createInsertSchema(nutritionMenus).omit({
  id: true,
});

export const nutritionMenusRelations = relations(nutritionMenus, ({ one }) => ({
  user: one(users, {
    fields: [nutritionMenus.createdBy],
    references: [users.id],
  }),
}));

// Food stock model
export const foodStocks = pgTable("food_stocks", {
  id: serial("id").primaryKey(),
  itemName: text("item_name").notNull(),
  quantity: doublePrecision("quantity").notNull(),
  unit: text("unit").notNull(),
  receivedDate: date("received_date").notNull(),
  expiryDate: date("expiry_date"),
  supplierName: text("supplier_name").notNull(),
  remarks: text("remarks"),
});

export const insertFoodStockSchema = createInsertSchema(foodStocks).omit({
  id: true,
});

// Invoices model
export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  invoiceNumber: text("invoice_number").notNull().unique(),
  date: date("date").notNull(),
  supplierName: text("supplier_name").notNull(),
  amount: doublePrecision("amount").notNull(),
  paymentStatus: text("payment_status").notNull(), // paid, pending
  remarks: text("remarks"),
});

export const insertInvoiceSchema = createInsertSchema(invoices).omit({
  id: true,
});

// Anganwadi helpers model
export const helpers = pgTable("helpers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(), // cook, assistant, cleaner, etc.
  contactNumber: text("contact_number").notNull(),
  address: text("address").notNull(),
  joinDate: date("join_date").notNull(),
  workingHours: text("working_hours").notNull(), // e.g., "9 AM - 5 PM"
  salaryPerMonth: doublePrecision("salary_per_month").notNull(),
});

export const insertHelperSchema = createInsertSchema(helpers).omit({
  id: true,
});

// Export types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Child = typeof children.$inferSelect;
export type InsertChild = z.infer<typeof insertChildSchema>;

export type Attendance = typeof attendance.$inferSelect;
export type InsertAttendance = z.infer<typeof insertAttendanceSchema>;

export type MedicalRecord = typeof medicalRecords.$inferSelect;
export type InsertMedicalRecord = z.infer<typeof insertMedicalRecordSchema>;

export type NutritionMenu = typeof nutritionMenus.$inferSelect;
export type InsertNutritionMenu = z.infer<typeof insertNutritionMenuSchema>;

export type FoodStock = typeof foodStocks.$inferSelect;
export type InsertFoodStock = z.infer<typeof insertFoodStockSchema>;

export type Invoice = typeof invoices.$inferSelect;
export type InsertInvoice = z.infer<typeof insertInvoiceSchema>;

export type Helper = typeof helpers.$inferSelect;
export type InsertHelper = z.infer<typeof insertHelperSchema>;
