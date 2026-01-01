# Know Your Plastic

## Overview

"Know Your Plastic" is an educational website designed to bridge the knowledge gap around plastic waste. The application provides users with information about different types of plastics, correct disposal methods for common plastic products, and local recycling/collection infrastructure. The target audience includes students, households, and first-time learners seeking clear, accessible information about plastic waste management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state caching and synchronization
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style variant)
- **Build Tool**: Vite with custom plugins for Replit integration

The frontend follows a component-based architecture with:
- Pages in `client/src/pages/`
- Reusable UI components in `client/src/components/ui/`
- Custom hooks in `client/src/hooks/`
- Utility functions in `client/src/lib/`

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript (ESM modules)
- **API Design**: RESTful endpoints defined in `shared/routes.ts`
- **Database ORM**: Drizzle ORM with PostgreSQL dialect

The backend serves both the API and static frontend assets:
- Development: Vite dev server with HMR proxied through Express
- Production: Pre-built static files served from `dist/public/`

### Data Storage
- **Database**: PostgreSQL
- **Schema Location**: `shared/schema.ts`
- **Migrations**: Managed via Drizzle Kit (`drizzle-kit push`)

Database tables include:
- `plastic_types`: Recycling codes 1-7 with descriptions, recyclability, and disposal methods
- `products`: Common plastic products linked to plastic types
- `collection_centres`: Recycling locations with geolocation data
- `modules`: Educational content organized by category

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Drizzle table definitions and Zod validation schemas
- `routes.ts`: API route definitions with type-safe request/response schemas

### Build System
Custom build script (`script/build.ts`) using:
- Vite for frontend bundling
- esbuild for server bundling with selective dependency bundling for optimized cold starts

## External Dependencies

### Database
- **PostgreSQL**: Primary data store (connection via `DATABASE_URL` environment variable)
- **Drizzle ORM**: Type-safe database queries and schema management
- **connect-pg-simple**: PostgreSQL session store (if sessions are needed)

### UI Component Library
- **shadcn/ui**: Pre-built accessible components based on Radix UI primitives
- **Radix UI**: Headless UI primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework

### Mapping (Planned)
- **Leaflet**: Interactive maps for collection centre locations (types installed)

### Development Tools
- **Vite**: Frontend dev server and bundler
- **Replit Plugins**: Runtime error overlay, cartographer, dev banner for Replit environment

### Validation
- **Zod**: Runtime type validation for API requests/responses
- **drizzle-zod**: Automatic Zod schema generation from Drizzle tables