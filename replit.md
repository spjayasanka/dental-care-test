# Dental Care by Dr. Pradeep - Application Architecture

## Overview

This is a full-stack dental clinic website application built with modern web technologies. The application serves as a professional presence for a dental practice, allowing patients to learn about services, read testimonials, and book appointments online. The architecture follows a monorepo pattern with clear separation between client, server, and shared code.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **UI Components**: Radix UI primitives with custom styling for accessibility

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Style**: RESTful API with JSON responses
- **Middleware**: Custom logging, JSON parsing, and error handling
- **Development**: Hot reload with Vite integration in development mode

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Provider**: Neon Database (@neondatabase/serverless) for serverless PostgreSQL
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Fallback**: In-memory storage implementation for development

## Key Components

### Client Components
1. **Landing Page**: Single-page application with sections for hero, services, about, testimonials, and contact
2. **Navigation**: Fixed header with smooth scrolling navigation
3. **Appointment Form**: Comprehensive form with validation for appointment booking
4. **Service Showcase**: Professional presentation of dental services offered
5. **Testimonials**: Patient reviews and feedback display
6. **Contact Information**: Clinic details and contact methods

### Server Components
1. **Appointment API**: POST `/api/appointments` for creating appointments, GET `/api/appointments` for retrieving them
2. **Storage Layer**: Abstract interface with both database and in-memory implementations
3. **Error Handling**: Centralized error handling with appropriate HTTP status codes
4. **Request Logging**: Detailed logging for API requests with performance metrics

### Shared Components
1. **Database Schema**: Centralized schema definitions for users and appointments
2. **Validation Schemas**: Zod schemas for runtime validation
3. **Type Definitions**: Shared TypeScript types for data consistency

## Data Flow

1. **Patient Interaction**: Users navigate the single-page application to learn about services
2. **Appointment Booking**: Patients fill out the appointment form with personal details and preferences
3. **Form Validation**: Client-side validation using Zod schemas ensures data quality
4. **API Request**: Validated data is sent to the server via REST API
5. **Server Processing**: Express server validates and stores appointment data
6. **Database Storage**: Appointments are persisted in PostgreSQL via Drizzle ORM
7. **Response Handling**: Success/error feedback is displayed to the user via toast notifications

## External Dependencies

### Core Framework Dependencies
- React ecosystem: React 18, React DOM, React Hook Form
- Build tools: Vite, TypeScript, esbuild for production builds
- Database: Drizzle ORM, Neon Database serverless driver
- UI Framework: Radix UI components, Tailwind CSS

### Development Dependencies
- Drizzle Kit for database management
- PostCSS and Autoprefixer for CSS processing
- Type definitions for Node.js and browser APIs

### Third-party Integrations
- TanStack Query for efficient data fetching and caching
- Zod for runtime type validation
- Date-fns for date manipulation
- Wouter for lightweight routing

## Deployment Strategy

### Build Process
1. **Client Build**: Vite compiles React application with TypeScript and bundles assets
2. **Server Build**: esbuild bundles Express server with external dependencies
3. **Output**: Client builds to `dist/public`, server builds to `dist/index.js`

### Production Configuration
- **Start Command**: `npm start` runs the production server
- **Environment**: NODE_ENV=production for optimized builds
- **Static Assets**: Express serves built client files in production

### Development Workflow
- **Dev Command**: `npm run dev` starts development server with hot reload
- **Database**: `npm run db:push` applies schema changes
- **Type Checking**: `npm run check` validates TypeScript across the entire codebase

## Changelog
- June 28, 2025: Initial setup with complete dental website
- June 29, 2025: Updated website name to "Dental Care by Dr. Pradeep"
- June 29, 2025: Added authentic Google reviews from patient testimonials
- June 29, 2025: Implemented responsive Google Maps integration with "Our Location" section
- June 29, 2025: Added logo support structure for brand identity
- June 29, 2025: Updated all contact details with authentic clinic information
- June 29, 2025: Added Dr. Pradeep Gunawardhana's real credentials and registration details
- June 29, 2025: Updated clinic address to Matale location and working hours
- June 29, 2025: Removed doctor image and corrected experience to 10+ years
- January 12, 2025: Integrated free WhatsApp notifications using WhatsApp Web URLs (no Twilio/payment required)
- January 12, 2025: Added authentic Google Maps embed showing exact clinic location
- January 12, 2025: Integrated authentic brand logo (red heart-shaped dental logo) in navigation and footer

## User Preferences

Preferred communication style: Simple, everyday language.