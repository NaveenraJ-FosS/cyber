# CyberNetworking - Course Listing Platform

## Overview

CyberNetworking is a responsive course listing and enrollment platform focused on IT, Cybersecurity, and Networking courses. Built with React, TypeScript, and Express, the platform offers a comprehensive learning experience with features for browsing courses, user authentication, shopping cart functionality, and enrollment management. The application follows a monorepo structure with shared schemas between client and server, using Drizzle ORM for database management with PostgreSQL.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript and Vite as the build tool

**UI Component System**: 
- Shadcn/ui components built on Radix UI primitives
- TailwindCSS for styling with custom design tokens
- Component library follows the "new-york" style variant
- Comprehensive set of reusable UI components (dialogs, forms, cards, navigation, etc.)

**State Management**:
- React Context API for global state (CartContext for user and cart data)
- TanStack Query (React Query) for server state management and API calls
- React Hook Form with Zod for form validation and management

**Routing**:
- Wouter for lightweight client-side routing
- Protected routes pattern (header/footer only shown on authenticated pages)

**Key Pages**:
- SignupPage: User registration entry point
- LoginPage: Authentication without navigation elements
- HomePage: Main course listing with filtering, sorting, and pagination
- CourseDetailPage: Detailed course information with enrollment capability
- MyCoursesPage: User's cart and enrolled courses management
- VirtualLabPage: Virtual networking lab environment
- OfflineCoursesPage: Virtual class enrollment with form modal
- PricingPage: Subscription plans
- ContactPage: Contact form and information
- FAQPage: Frequently asked questions
- ProfilePage: User profile management with edit functionality
- ChangePasswordPage: Secure password change with validation
- TransactionPage: Purchase history and transaction details

### Backend Architecture

**Framework**: Express.js with TypeScript running on Node.js

**API Design**:
- RESTful API structure under `/api` prefix
- JSON request/response format
- Standardized error handling with appropriate HTTP status codes

**Key API Endpoints**:
- `POST /api/users/signup` - User registration
- `POST /api/users/login` - User authentication
- `GET /api/courses` - Retrieve all courses
- `GET /api/courses/:id` - Get single course details
- `POST /api/enrollments` - Create course enrollment
- `GET /api/enrollments/:userId` - Get user's enrollments
- `POST /api/cart` - Add course to cart
- `GET /api/cart/:userId` - Get user's cart items
- `DELETE /api/cart/:userId/:courseId` - Remove from cart

**Development Setup**:
- Vite middleware integration for HMR during development
- Custom logging for API requests with timing information
- Replit-specific plugins for development experience

**Data Storage Strategy**:
- Interface-based storage abstraction (IStorage)
- In-memory implementation (MemStorage) for development
- Designed to easily swap to database implementation
- Pre-seeded with course data for immediate functionality

### Data Storage Solutions

**ORM**: Drizzle ORM configured for PostgreSQL

**Database Schema**:

1. **users table**:
   - id (UUID, auto-generated)
   - name, email (unique), countryCode, contactNumber
   - password (optional for future authentication enhancement)
   - createdAt timestamp

2. **courses table**:
   - id (varchar primary key)
   - Course metadata: title, instructor, description, duration
   - Pricing: price, originalPrice
   - Engagement metrics: rating, reviewCount, studentCount
   - Media: thumbnail, provider, providerIcon
   - Content: videoPathTamil, videoPathEnglish
   - JSON fields: syllabus, features, whatYoullLearn
   - Optional badge field

3. **enrollments table**:
   - id (UUID)
   - Foreign keys: userId, courseId
   - enrolledAt timestamp
   - completed boolean flag

4. **cart_items table**:
   - id (UUID)
   - Foreign keys: userId, courseId
   - addedAt timestamp

**Schema Validation**:
- Drizzle-Zod integration for runtime validation
- Shared schema types between client and server
- Custom signup schema with password confirmation

**Migration Strategy**:
- Migrations stored in `/migrations` directory
- Drizzle Kit configured for schema push and generation
- DATABASE_URL environment variable required

### Authentication and Authorization

**Current Implementation**:
- Basic email/password authentication
- Session management through CartContext with localStorage persistence
- User data persisted across page refreshes
- Login redirects to course listing page
- Signup redirects to course listing page
- Protected route component for authenticated pages

**User Account Management**:
- User dropdown menu in navbar with Profile, Change Password, Transaction, and Logout options
- Profile page with editable user information (name, email, contact, role)
- Change password functionality with validation (minimum 6 characters, password match)
- Transaction history page showing purchased courses
- Logout functionality clears user session and redirects to login

**User Context Features**:
- Extended User interface includes: id, name, email, contactNumber, role, countryCode
- updateUserProfile function for profile updates
- logout function for session cleanup
- localStorage integration for session persistence

**Route Protection**:
- ProtectedRoute component wraps authenticated pages
- Automatic redirect to /login for unauthenticated users
- Protected routes: /profile, /change-password, /transaction

**Security Considerations**:
- Plain-text password storage (intended for development/demo)
- Client-side user state management with localStorage
- No JWT or session tokens implemented
- Password validation on change password form

**Design for Enhancement**:
- Storage interface ready for proper session management
- Password field exists in schema for future bcrypt integration
- API structure supports adding middleware for authentication

### External Dependencies

**Database**:
- PostgreSQL via Neon Database serverless driver
- Connection via DATABASE_URL environment variable
- Drizzle ORM for database operations

**UI Framework**:
- Radix UI for accessible component primitives
- TailwindCSS for utility-first styling
- Lucide React for icons
- React Icons for brand icons (Cisco, payment providers)

**Form Handling**:
- React Hook Form for form state management
- Zod for schema validation
- @hookform/resolvers for Zod integration

**Development Tools**:
- Vite for build tooling and dev server
- esbuild for production server bundling
- TypeScript for type safety
- Replit-specific plugins for development environment

**Data Fetching**:
- TanStack Query for server state management
- Custom API request wrapper with fetch
- Automatic query invalidation and refetching

**Third-Party Services** (Ready for Integration):
- Payment processing infrastructure in PaymentModal (UI ready, no actual payment gateway)
- Video player component (UI ready, no actual video streaming service)
- Virtual lab environment (UI ready, no actual lab provisioning)