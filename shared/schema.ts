import { sql } from "drizzle-orm";
import {
  pgTable,
  text,
  varchar,
  decimal,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  countryCode: text("country_code").notNull(),
  contactNumber: text("contact_number").notNull(),
  password: text("password"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const courses = pgTable("courses", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  instructor: text("instructor").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  originalPrice: decimal("original_price", { precision: 10, scale: 2 }),
  rating: decimal("rating", { precision: 3, scale: 2 }).notNull(),
  reviewCount: integer("review_count").notNull(),
  studentCount: integer("student_count").notNull(),
  duration: text("duration").notNull(),
  thumbnail: text("thumbnail").notNull(),
  provider: text("provider").notNull(),
  providerIcon: text("provider_icon").notNull(),
  badge: text("badge"),
  videoPathTamil: text("video_path_tamil"),
  videoPathEnglish: text("video_path_english"),
  syllabus: text("syllabus").notNull(), // JSON string
  features: text("features").notNull(), // JSON string
  whatYoullLearn: text("what_youll_learn").notNull(), // JSON string
});

export const enrollments = pgTable("enrollments", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id")
    .notNull()
    .references(() => users.id),
  courseId: varchar("course_id")
    .notNull()
    .references(() => courses.id),
  enrolledAt: timestamp("enrolled_at").defaultNow(),
  completed: boolean("completed").default(false),
});

export const cartItems = pgTable("cart_items", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id")
    .notNull()
    .references(() => users.id),
  courseId: varchar("course_id")
    .notNull()
    .references(() => courses.id),
  addedAt: timestamp("added_at").defaultNow(),
});

export const courseModules = pgTable("course_modules", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  courseId: varchar("course_id")
    .notNull()
    .references(() => courses.id),
  moduleNumber: integer("module_number").notNull(),
  title: text("title").notNull(),
  videoPathEnglish: text("video_path_english").notNull(),
  videoPathTamil: text("video_path_tamil").notNull(),
  duration: text("duration").notNull(),
});

export const moduleProgress = pgTable("module_progress", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id")
    .notNull()
    .references(() => users.id),
  moduleId: varchar("module_id")
    .notNull()
    .references(() => courseModules.id),
  completed: boolean("completed").default(false),
  lastWatchedAt: timestamp("last_watched_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertCourseSchema = createInsertSchema(courses);

export const insertEnrollmentSchema = createInsertSchema(enrollments).omit({
  id: true,
  enrolledAt: true,
});

export const insertCartItemSchema = createInsertSchema(cartItems).omit({
  id: true,
  addedAt: true,
});

export const insertCourseModuleSchema = createInsertSchema(courseModules).omit({
  id: true,
});

export const insertModuleProgressSchema = createInsertSchema(moduleProgress).omit({
  id: true,
  lastWatchedAt: true,
});

export const signupSchema = insertUserSchema
  .extend({
    confirmPassword: z
      .string()
      .min(8, "Password must be at least 8 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Course = typeof courses.$inferSelect;
export type Enrollment = typeof enrollments.$inferSelect;
export type CartItem = typeof cartItems.$inferSelect;
export type CourseModule = typeof courseModules.$inferSelect;
export type ModuleProgress = typeof moduleProgress.$inferSelect;
export type SignupData = z.infer<typeof signupSchema>;

// MongoDB-specific schemas for new collections
export interface ContactMessage {
  _id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: Date;
}

export interface OfflineEnrollment {
  _id?: string;
  fullName: string;
  contactNumber: string;
  email: string;
  status: 'working-professional' | 'student';
  preferredLanguage: 'english' | 'tamil';
  course: string;
  enrolledAt: Date;
}

export interface UserLogin {
  _id?: string;
  userId: string;
  loginAt: Date;
  ipAddress?: string;
  userAgent?: string;
}

// Insert schemas for validation
export const insertContactMessageSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const insertOfflineEnrollmentSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  contactNumber: z.string().min(10, "Valid contact number is required"),
  email: z.string().email("Invalid email address"),
  status: z.enum(['working-professional', 'student']),
  preferredLanguage: z.enum(['english', 'tamil']),
  course: z.string().min(1, "Course is required"),
});

export const insertUserLoginSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  ipAddress: z.string().optional(),
  userAgent: z.string().optional(),
});

export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type InsertOfflineEnrollment = z.infer<typeof insertOfflineEnrollmentSchema>;
export type InsertUserLogin = z.infer<typeof insertUserLoginSchema>;
