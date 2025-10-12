import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, signupSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.post("/api/users/signup", async (req, res) => {
    try {
      const validatedData = signupSchema.parse(req.body);
      const { confirmPassword, ...userData } = validatedData;
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists with this email" });
      }
      
      const user = await storage.createUser(userData);
      res.json({ user: { id: user.id, name: user.name, email: user.email } });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/users/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      // Track login activity
      await storage.createUserLogin({
        userId: user.id,
        ipAddress: req.ip || req.socket.remoteAddress || 'unknown',
        userAgent: req.headers['user-agent'] || 'unknown'
      });
      
      res.json({ user: { id: user.id, name: user.name, email: user.email, contactNumber: user.contactNumber, countryCode: user.countryCode } });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Course routes
  app.get("/api/courses", async (req, res) => {
    try {
      const courses = await storage.getAllCourses();
      res.json(courses);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch courses" });
    }
  });

  app.get("/api/courses/:id", async (req, res) => {
    try {
      const course = await storage.getCourse(req.params.id);
      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }
      res.json(course);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch course" });
    }
  });

  // Cart routes
  app.get("/api/cart/:userId", async (req, res) => {
    try {
      const cartItems = await storage.getCartItems(req.params.userId);
      const courseIds = cartItems.map(item => item.courseId);
      const courses = await storage.getCoursesByIds(courseIds);
      
      const cartWithCourses = cartItems.map(item => ({
        ...item,
        course: courses.find(course => course.id === item.courseId)
      }));
      
      res.json(cartWithCourses);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cart items" });
    }
  });

  app.post("/api/cart", async (req, res) => {
    try {
      const { userId, courseId } = req.body;
      
      // Check if item already in cart
      const existingItems = await storage.getCartItems(userId);
      const alreadyInCart = existingItems.some(item => item.courseId === courseId);
      
      if (alreadyInCart) {
        return res.status(400).json({ message: "Course already in cart" });
      }
      
      const cartItem = await storage.addToCart({ userId, courseId });
      res.json(cartItem);
    } catch (error) {
      res.status(500).json({ message: "Failed to add to cart" });
    }
  });

  app.delete("/api/cart/:userId/:courseId", async (req, res) => {
    try {
      await storage.removeFromCart(req.params.userId, req.params.courseId);
      res.json({ message: "Item removed from cart" });
    } catch (error) {
      res.status(500).json({ message: "Failed to remove from cart" });
    }
  });

  // Enrollment routes
  app.post("/api/enrollments", async (req, res) => {
    try {
      const { userId, courseId } = req.body;
      const enrollment = await storage.createEnrollment({ userId, courseId });
      
      // Remove from cart if exists
      await storage.removeFromCart(userId, courseId);
      
      res.json(enrollment);
    } catch (error) {
      res.status(500).json({ message: "Failed to create enrollment" });
    }
  });

  app.get("/api/enrollments/:userId", async (req, res) => {
    try {
      const enrollments = await storage.getUserEnrollments(req.params.userId);
      res.json(enrollments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch enrollments" });
    }
  });

  // Module routes
  app.get("/api/courses/:courseId/modules", async (req, res) => {
    try {
      const modules = await storage.getCourseModules(req.params.courseId);
      res.json(modules);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch course modules" });
    }
  });

  app.get("/api/modules/:moduleId", async (req, res) => {
    try {
      const module = await storage.getModule(req.params.moduleId);
      if (!module) {
        return res.status(404).json({ message: "Module not found" });
      }
      res.json(module);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch module" });
    }
  });

  // Progress routes
  app.post("/api/progress", async (req, res) => {
    try {
      const { userId, moduleId, completed } = req.body;
      
      // Validate request body
      if (!userId || !moduleId || typeof completed !== 'boolean') {
        return res.status(400).json({ message: "Invalid request: userId, moduleId, and completed are required" });
      }
      
      // Verify module exists
      const module = await storage.getModule(moduleId);
      if (!module) {
        return res.status(404).json({ message: "Module not found" });
      }
      
      // Verify user is enrolled in the course
      const enrollments = await storage.getUserEnrollments(userId);
      const isEnrolled = enrollments.some(e => e.courseId === module.courseId);
      
      if (!isEnrolled) {
        return res.status(403).json({ message: "User not enrolled in this course" });
      }
      
      const progress = await storage.updateModuleProgress({ userId, moduleId, completed });
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  app.get("/api/progress/:userId/:courseId", async (req, res) => {
    try {
      const progress = await storage.getUserModuleProgress(req.params.userId, req.params.courseId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;
      
      if (!name || !email || !subject || !message) {
        return res.status(400).json({ message: "All fields are required" });
      }
      
      const contactMessage = await storage.createContactMessage({
        name,
        email,
        subject,
        message
      });
      
      res.json({ message: "Contact form submitted successfully", data: contactMessage });
    } catch (error) {
      res.status(500).json({ message: "Failed to submit contact form" });
    }
  });

  // Offline enrollment submission
  app.post("/api/offline-enrollments", async (req, res) => {
    try {
      const { fullName, contactNumber, email, status, preferredLanguage, course } = req.body;
      
      if (!fullName || !contactNumber || !email || !status || !preferredLanguage || !course) {
        return res.status(400).json({ message: "All fields are required" });
      }
      
      const enrollment = await storage.createOfflineEnrollment({
        fullName,
        contactNumber,
        email,
        status,
        preferredLanguage,
        course
      });
      
      res.json({ message: "Enrollment submitted successfully", data: enrollment });
    } catch (error) {
      res.status(500).json({ message: "Failed to submit enrollment" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
