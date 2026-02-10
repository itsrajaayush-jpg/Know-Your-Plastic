# Know Your Plastic - Technical Audit & State

## Project Overview
"Know Your Plastic" is an educational full-stack application for plastic waste management.

## Current State (Feb 10, 2026)
- **Database**: Neon PostgreSQL (Connected via DATABASE_URL)
- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Express.js, Node.js
- **ORM**: Drizzle ORM

## Database Schema Highlights
- `plastic_types`: Comprehensive info on codes 1-7.
- `products`: Disposal guide for common household items.
- `collection_centres`: 10+ Bengaluru locations with geolocation.
- `success_stories`: User-submitted testimonials (Name, Story, Rating).
- `modules`: Educational content units.

## Key Attributes & Changes
1. **Interactive Map**: Leaflet integration with color-coded markers (Green for Recycling, Blue for Collection).
2. **Success Story Engine**: Full CRUD-ready system for user impact stories.
3. **Bengaluru Specificity**: Tailored location data and local center mapping.
4. **Persistent Persistence**: Migration from local/memory storage to Neon PostgreSQL.
5. **UI/UX Refinements**: Navigation improvements, list-view for centers, and responsive disposal guides.

## Backup Manifest
- `project_data_backup.sql`: Contains the full database structure and all records.
- `replit.md`: Technical documentation and project preferences.
