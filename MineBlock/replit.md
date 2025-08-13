# Overview

This is a full-stack web application built with React/TypeScript frontend and Express.js backend, implementing a modern development stack with shadcn/ui components and PostgreSQL database integration. The application appears to be a Minecraft-themed website showcasing game features and information, with a clean architectural separation between client and server code.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with a simple Switch/Route pattern
- **UI Components**: shadcn/ui component library built on Radix UI primitives with Tailwind CSS styling
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Form Handling**: React Hook Form with Zod validation through @hookform/resolvers

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon serverless PostgreSQL (@neondatabase/serverless)
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Development Setup**: Hot reload with tsx for development server
- **Production Build**: esbuild for server bundling

## Data Storage Solutions
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database queries
- **Schema Definition**: Centralized schema definitions in `/shared/schema.ts` using Drizzle's pgTable
- **Migration System**: Drizzle Kit manages database migrations in `/migrations` directory
- **Validation**: Zod schemas generated from Drizzle schemas for runtime validation
- **Fallback Storage**: In-memory storage implementation (MemStorage) for development/testing

## Authentication and Authorization
- **Session Management**: Basic setup prepared with connect-pg-simple for PostgreSQL session storage
- **User Schema**: Simple user model with username/password fields and UUID primary keys
- **Security**: Password hashing and validation patterns ready for implementation

## External Dependencies
- **Database**: Neon PostgreSQL serverless database
- **UI Library**: Radix UI primitives for accessible component foundations
- **Styling**: Tailwind CSS for utility-first styling approach
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date manipulation and formatting
- **Development Tools**: Replit-specific plugins for development environment integration
- **Build Tools**: Vite for frontend bundling, esbuild for backend compilation

The architecture follows modern full-stack patterns with clear separation of concerns, type safety throughout the stack, and a scalable foundation for adding features like authentication, real-time updates, and complex business logic.