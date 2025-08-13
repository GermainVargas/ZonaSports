# Overview

SportZone is a full-stack e-commerce web application for sporting goods built with React, Express.js, and PostgreSQL. The application features a modern UI for showcasing sports products, an admin dashboard for content management, user authentication, and contact functionality. It uses a monorepo structure with shared schemas and types between frontend and backend.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Forms**: React Hook Form with Zod validation

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Authentication**: Passport.js with local strategy and session-based auth
- **Session Storage**: In-memory storage with express-session
- **File Uploads**: Multer for handling image uploads
- **API Design**: RESTful endpoints with proper error handling
- **Development**: Hot reload with Vite middleware integration

## Database Architecture
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Management**: Shared schema definitions between frontend and backend
- **Tables**: Users, products, gallery images, contacts, and analytics
- **Validation**: Drizzle-Zod for runtime type validation
- **Migrations**: Drizzle Kit for database schema migrations

## Authentication & Authorization
- **Strategy**: Session-based authentication using Passport.js
- **Security**: Scrypt for password hashing with salt
- **Authorization**: Role-based access control (admin vs regular users)
- **Session Management**: Express-session with configurable storage

## Project Structure
- **Shared**: Common types, schemas, and utilities
- **Client**: React frontend with component-based architecture
- **Server**: Express backend with route handlers and middleware
- **Monorepo**: TypeScript configuration shared across packages

# External Dependencies

## Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database driver for Neon
- **drizzle-orm**: Type-safe ORM for PostgreSQL operations
- **@tanstack/react-query**: Server state management and caching
- **passport**: Authentication middleware for Express
- **multer**: Multipart form data handling for file uploads

## UI Dependencies
- **@radix-ui/***: Headless UI components for accessibility
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: CSS-in-JS variant management
- **lucide-react**: Icon library for React components

## Development Dependencies
- **vite**: Build tool and development server
- **typescript**: Type checking and compilation
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **@replit/vite-plugin-cartographer**: Development tooling for Replit