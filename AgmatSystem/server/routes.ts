import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertChildSchema, 
  insertAttendanceSchema, 
  insertMedicalRecordSchema, 
  insertNutritionMenuSchema, 
  insertFoodStockSchema, 
  insertInvoiceSchema, 
  insertHelperSchema 
} from "@shared/schema";
import session from "express-session";
import MemoryStore from "memorystore";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";

const SessionStore = MemoryStore(session);

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup session
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "AGMAT_SECRET_KEY",
      resave: false,
      saveUninitialized: false,
      cookie: { secure: process.env.NODE_ENV === "production", maxAge: 86400000 }, // 24 hours
      store: new SessionStore({
        checkPeriod: 86400000, // 24 hours
      }),
    })
  );

  // Setup authentication
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await storage.getUserByUsername(username);
        if (!user) {
          return done(null, false, { message: "Incorrect username" });
        }
        
        // In a real app, you would hash passwords and use a secure comparison
        if (user.password !== password) {
          return done(null, false, { message: "Incorrect password" });
        }
        
        return done(null, user);
      } catch (error) {
        return done(error);
      }
    })
  );

  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: number, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });

  // Authentication middleware for protected routes
  const isAuthenticated = (req: Request, res: Response, next: any) => {
    if (req.isAuthenticated()) {
      return next();
    }
    res.status(401).json({ message: "Unauthorized" });
  };

  // Check if user is admin
  const isAdmin = (req: Request, res: Response, next: any) => {
    if (req.isAuthenticated() && req.user && (req.user as any).role === "admin") {
      return next();
    }
    res.status(403).json({ message: "Forbidden: Admin access required" });
  };

  // Auth Routes
  app.post("/api/auth/login", (req, res, next) => {
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) return next(err);
      if (!user) return res.status(401).json({ message: info.message });
      
      req.logIn(user, (err) => {
        if (err) return next(err);
        return res.json({ 
          id: user.id, 
          username: user.username, 
          fullName: user.fullName,
          email: user.email,
          role: user.role 
        });
      });
    })(req, res, next);
  });

  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const existingUser = await storage.getUserByUsername(userData.username);
      
      if (existingUser) {
        return res.status(409).json({ message: "Username already exists" });
      }
      
      const user = await storage.createUser(userData);
      res.status(201).json({ 
        id: user.id, 
        username: user.username, 
        fullName: user.fullName,
        email: user.email,
        role: user.role 
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/auth/user", (req, res) => {
    if (req.isAuthenticated()) {
      const user = req.user as any;
      res.json({ 
        id: user.id, 
        username: user.username, 
        fullName: user.fullName,
        email: user.email,
        role: user.role 
      });
    } else {
      res.status(401).json({ message: "Not authenticated" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) return res.status(500).json({ message: "Logout failed" });
      res.json({ message: "Logout successful" });
    });
  });

  // User routes (admin only)
  app.get("/api/users", isAdmin, async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      // Don't send passwords
      const safeUsers = users.map(user => ({
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }));
      res.json(safeUsers);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/users/:id", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const user = await storage.getUser(id);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Don't send password
      const { password, ...safeUser } = user;
      res.json(safeUser);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.put("/api/users/:id", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const userData = insertUserSchema.partial().parse(req.body);
      const updatedUser = await storage.updateUser(id, userData);
      
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Don't send password
      const { password, ...safeUser } = updatedUser;
      res.json(safeUser);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/users/:id", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteUser(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "User not found" });
      }
      
      res.json({ message: "User deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Child routes
  app.get("/api/children", isAuthenticated, async (req, res) => {
    try {
      const children = await storage.getAllChildren();
      res.json(children);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/children/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const child = await storage.getChild(id);
      
      if (!child) {
        return res.status(404).json({ message: "Child not found" });
      }
      
      res.json(child);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/children", isAuthenticated, async (req, res) => {
    try {
      const childData = insertChildSchema.parse(req.body);
      const child = await storage.createChild(childData);
      res.status(201).json(child);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.put("/api/children/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const childData = insertChildSchema.partial().parse(req.body);
      const updatedChild = await storage.updateChild(id, childData);
      
      if (!updatedChild) {
        return res.status(404).json({ message: "Child not found" });
      }
      
      res.json(updatedChild);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/children/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteChild(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Child not found" });
      }
      
      res.json({ message: "Child deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Attendance routes
  app.get("/api/attendance", isAuthenticated, async (req, res) => {
    try {
      const attendance = await storage.getAllAttendance();
      res.json(attendance);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/attendance/child/:childId", isAuthenticated, async (req, res) => {
    try {
      const childId = parseInt(req.params.childId);
      const attendance = await storage.getAttendanceByChild(childId);
      res.json(attendance);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/attendance/date/:date", isAuthenticated, async (req, res) => {
    try {
      const date = new Date(req.params.date);
      const attendance = await storage.getAttendanceByDate(date);
      res.json(attendance);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/attendance", isAuthenticated, async (req, res) => {
    try {
      const attendanceData = insertAttendanceSchema.parse(req.body);
      // Check if attendance for this child on this date already exists
      const existingAttendance = await storage.getAttendanceByChildAndDate(
        attendanceData.childId, 
        attendanceData.date
      );
      
      if (existingAttendance) {
        return res.status(409).json({ 
          message: "Attendance for this child on this date already exists" 
        });
      }
      
      const attendance = await storage.createAttendance(attendanceData);
      res.status(201).json(attendance);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.put("/api/attendance/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const attendanceData = insertAttendanceSchema.partial().parse(req.body);
      const updatedAttendance = await storage.updateAttendance(id, attendanceData);
      
      if (!updatedAttendance) {
        return res.status(404).json({ message: "Attendance record not found" });
      }
      
      res.json(updatedAttendance);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/attendance/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteAttendance(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Attendance record not found" });
      }
      
      res.json({ message: "Attendance record deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Medical records routes
  app.get("/api/medical-records", isAuthenticated, async (req, res) => {
    try {
      const records = await storage.getAllMedicalRecords();
      res.json(records);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/medical-records/child/:childId", isAuthenticated, async (req, res) => {
    try {
      const childId = parseInt(req.params.childId);
      const records = await storage.getMedicalRecordsByChild(childId);
      res.json(records);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/medical-records/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const record = await storage.getMedicalRecord(id);
      
      if (!record) {
        return res.status(404).json({ message: "Medical record not found" });
      }
      
      res.json(record);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/medical-records", isAuthenticated, async (req, res) => {
    try {
      const recordData = insertMedicalRecordSchema.parse(req.body);
      const record = await storage.createMedicalRecord(recordData);
      res.status(201).json(record);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.put("/api/medical-records/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const recordData = insertMedicalRecordSchema.partial().parse(req.body);
      const updatedRecord = await storage.updateMedicalRecord(id, recordData);
      
      if (!updatedRecord) {
        return res.status(404).json({ message: "Medical record not found" });
      }
      
      res.json(updatedRecord);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/medical-records/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteMedicalRecord(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Medical record not found" });
      }
      
      res.json({ message: "Medical record deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Nutrition menu routes
  app.get("/api/nutrition-menus", isAuthenticated, async (req, res) => {
    try {
      const menus = await storage.getAllNutritionMenus();
      res.json(menus);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/nutrition-menus/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const menu = await storage.getNutritionMenu(id);
      
      if (!menu) {
        return res.status(404).json({ message: "Nutrition menu not found" });
      }
      
      res.json(menu);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/nutrition-menus", isAuthenticated, async (req, res) => {
    try {
      const menuData = insertNutritionMenuSchema.parse(req.body);
      const menu = await storage.createNutritionMenu(menuData);
      res.status(201).json(menu);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.put("/api/nutrition-menus/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const menuData = insertNutritionMenuSchema.partial().parse(req.body);
      const updatedMenu = await storage.updateNutritionMenu(id, menuData);
      
      if (!updatedMenu) {
        return res.status(404).json({ message: "Nutrition menu not found" });
      }
      
      res.json(updatedMenu);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/nutrition-menus/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteNutritionMenu(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Nutrition menu not found" });
      }
      
      res.json({ message: "Nutrition menu deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Food stock routes
  app.get("/api/food-stocks", isAuthenticated, async (req, res) => {
    try {
      const stocks = await storage.getAllFoodStocks();
      res.json(stocks);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/food-stocks/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const stock = await storage.getFoodStock(id);
      
      if (!stock) {
        return res.status(404).json({ message: "Food stock not found" });
      }
      
      res.json(stock);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/food-stocks", isAuthenticated, async (req, res) => {
    try {
      const stockData = insertFoodStockSchema.parse(req.body);
      const stock = await storage.createFoodStock(stockData);
      res.status(201).json(stock);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.put("/api/food-stocks/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const stockData = insertFoodStockSchema.partial().parse(req.body);
      const updatedStock = await storage.updateFoodStock(id, stockData);
      
      if (!updatedStock) {
        return res.status(404).json({ message: "Food stock not found" });
      }
      
      res.json(updatedStock);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/food-stocks/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteFoodStock(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Food stock not found" });
      }
      
      res.json({ message: "Food stock deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Invoice routes
  app.get("/api/invoices", isAuthenticated, async (req, res) => {
    try {
      const invoices = await storage.getAllInvoices();
      res.json(invoices);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/invoices/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const invoice = await storage.getInvoice(id);
      
      if (!invoice) {
        return res.status(404).json({ message: "Invoice not found" });
      }
      
      res.json(invoice);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/invoices", isAuthenticated, async (req, res) => {
    try {
      const invoiceData = insertInvoiceSchema.parse(req.body);
      
      // Check if invoice number already exists
      const existingInvoice = await storage.getInvoiceByNumber(invoiceData.invoiceNumber);
      if (existingInvoice) {
        return res.status(409).json({ message: "Invoice number already exists" });
      }
      
      const invoice = await storage.createInvoice(invoiceData);
      res.status(201).json(invoice);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.put("/api/invoices/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const invoiceData = insertInvoiceSchema.partial().parse(req.body);
      
      // If invoice number is being updated, check for duplicates
      if (invoiceData.invoiceNumber) {
        const existingInvoice = await storage.getInvoiceByNumber(invoiceData.invoiceNumber);
        if (existingInvoice && existingInvoice.id !== id) {
          return res.status(409).json({ message: "Invoice number already exists" });
        }
      }
      
      const updatedInvoice = await storage.updateInvoice(id, invoiceData);
      
      if (!updatedInvoice) {
        return res.status(404).json({ message: "Invoice not found" });
      }
      
      res.json(updatedInvoice);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/invoices/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteInvoice(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Invoice not found" });
      }
      
      res.json({ message: "Invoice deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Helper routes
  app.get("/api/helpers", isAuthenticated, async (req, res) => {
    try {
      const helpers = await storage.getAllHelpers();
      res.json(helpers);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/helpers/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const helper = await storage.getHelper(id);
      
      if (!helper) {
        return res.status(404).json({ message: "Helper not found" });
      }
      
      res.json(helper);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/helpers", isAuthenticated, async (req, res) => {
    try {
      const helperData = insertHelperSchema.parse(req.body);
      const helper = await storage.createHelper(helperData);
      res.status(201).json(helper);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.put("/api/helpers/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const helperData = insertHelperSchema.partial().parse(req.body);
      const updatedHelper = await storage.updateHelper(id, helperData);
      
      if (!updatedHelper) {
        return res.status(404).json({ message: "Helper not found" });
      }
      
      res.json(updatedHelper);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/helpers/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteHelper(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Helper not found" });
      }
      
      res.json({ message: "Helper deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
