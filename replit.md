# Overview

This is a B2B grocery marketplace application designed for restaurant owners to connect with food vendors and manage procurement. The platform features a React frontend with a modern shadcn/ui component library, an Express.js backend, and PostgreSQL database with Drizzle ORM. The application supports user authentication through Replit Auth, shopping cart functionality, and comprehensive product management with categories and vendor relationships.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for type safety and modern development
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing
- **TanStack Query** for server state management, caching, and API synchronization
- **shadcn/ui** component library built on Radix UI primitives for accessible, customizable components
- **Tailwind CSS** for utility-first styling with CSS custom properties for theming
- **React Hook Form** with Zod resolvers for form validation and management

## Backend Architecture
- **Express.js** server with TypeScript support using ESM modules
- **RESTful API design** with structured route handlers in `/server/routes.ts`
- **Middleware-based architecture** for request logging, error handling, and authentication
- **Session-based authentication** using express-session with PostgreSQL storage
- **Storage layer abstraction** in `/server/storage.ts` for database operations

## Authentication & Authorization
- **Replit Auth integration** using OpenID Connect (OIDC) for secure user authentication
- **Passport.js** strategy for handling OAuth flows
- **Session management** with PostgreSQL-backed session store using connect-pg-simple
- **User role system** supporting restaurant_owner, vendor, and admin roles
- **Protected routes** with authentication middleware for API endpoints

## Database Design
- **PostgreSQL** as the primary database with connection pooling via Neon serverless
- **Drizzle ORM** for type-safe database operations and schema management
- **Schema-first approach** with shared TypeScript types between client and server
- **Relational data model** supporting users, categories, vendors, products, cart items, orders, and order items
- **UUID primary keys** for better scalability and security
- **Foreign key relationships** maintaining data integrity across entities

## Data Flow & State Management
- **Centralized API layer** using TanStack Query for caching and synchronization
- **Optimistic updates** for cart operations to improve user experience
- **Error boundary handling** with toast notifications for user feedback
- **Type-safe API requests** using shared schema validation with Zod
- **Automatic query invalidation** to keep data fresh across components

# External Dependencies

## Database & Infrastructure
- **@neondatabase/serverless** - PostgreSQL serverless database connection with WebSocket support
- **connect-pg-simple** - PostgreSQL session store for Express sessions
- **drizzle-orm** - Type-safe ORM with PostgreSQL dialect
- **drizzle-kit** - Database migration and schema management tools

## Authentication Services
- **Replit Auth** via OpenID Connect for user authentication and authorization
- **passport** - Authentication middleware for Node.js
- **openid-client** - OpenID Connect/OAuth 2.0 client library

## UI Component Libraries
- **@radix-ui/react-*** - Comprehensive set of accessible UI primitives
- **shadcn/ui** - Pre-built component library based on Radix UI
- **lucide-react** - Icon library for consistent iconography
- **cmdk** - Command palette component for search functionality

## Development & Build Tools
- **Vite** - Fast build tool and development server
- **@vitejs/plugin-react** - React plugin for Vite
- **@replit/vite-plugin-runtime-error-modal** - Development error handling
- **@replit/vite-plugin-cartographer** - Replit-specific development tooling
- **esbuild** - Fast JavaScript bundler for production builds

## Utility Libraries
- **date-fns** - Date manipulation and formatting
- **memoizee** - Function memoization for performance optimization
- **class-variance-authority** - Utility for creating variant-based component APIs
- **clsx** & **tailwind-merge** - Conditional className utilities