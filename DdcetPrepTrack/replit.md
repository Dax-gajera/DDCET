# DDCET Exam Preparation Tracker

## Overview

A single-page task management application designed for DDCET exam preparation. The system enables users to track their study progress through hierarchical tasks, daily assignments, and visual progress indicators. The application features a GitHub-style activity calendar, dual progress bars for overall and daily completion tracking, and a motivational design approach inspired by productivity tools like Linear and Notion.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR support
- Wouter for lightweight client-side routing (dashboard and task detail views)
- Single-page application architecture with component-based design

**State Management**
- TanStack Query (React Query) for server state management and caching
- Custom context-based task store (`TaskProvider`) for centralized task state
- Query client configured with infinite stale time and disabled automatic refetching for predictable behavior

**UI Component Library**
- Shadcn/ui component system with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Component variants using class-variance-authority (CVA)
- Custom color system supporting light/dark themes via CSS variables

**Design System**
- Typography: DM Sans/Inter for UI, JetBrains Mono for metrics
- Spacing system based on Tailwind's standard scale (2, 4, 6, 8, 12, 16, 20)
- Visual hierarchy prioritizing progress visibility and task completion
- GitHub-inspired heat map calendar for activity visualization
- Motivational design elements with progress bars and achievement feedback

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for RESTful API endpoints
- HTTP server creation via Node's native `http` module
- Custom logging middleware for request/response tracking
- JSON body parsing with raw body preservation for webhook support

**API Design**
- RESTful endpoints for task CRUD operations (`/api/tasks`)
- Hierarchical task retrieval with recursive subtask building
- Validation using Zod schemas derived from Drizzle ORM models
- Error handling with appropriate HTTP status codes

**Data Layer**
- In-memory storage implementation (`MemStorage`) for development
- Interface-based storage abstraction (`IStorage`) for easy database swapping
- Task model supporting parent-child relationships for hierarchical organization
- UUID-based primary keys for distributed-friendly identifiers

### Database Schema

**Task Entity**
- `id`: UUID primary key
- `name`: Task title (required)
- `description`: Optional detailed description
- `targetDate`: Date field for task deadlines
- `completed`: Boolean flag for completion status
- `assignedToday`: Boolean for daily task assignment
- `completedDate`: Nullable date tracking when task was completed
- `parentId`: Self-referencing foreign key for hierarchical task relationships

**User Entity** (defined but not actively used)
- `id`: UUID primary key
- `username`: Unique identifier for authentication
- `password`: Hashed password storage

**Recursive Task Structure**
- Tasks can have unlimited subtask depth through `parentId` relationship
- Frontend recursively builds task trees for display
- Completion counting excludes parent tasks (only leaf nodes counted)

### External Dependencies

**Database**
- Drizzle ORM configured for PostgreSQL dialect
- Neon Database serverless driver (`@neondatabase/serverless`)
- Schema-first approach with `drizzle-zod` for validation schema generation
- Migration files stored in `./migrations` directory
- Connection via `DATABASE_URL` environment variable

**Third-Party Services**
- None currently integrated (no authentication, payment, or external APIs active)

**Development Tools**
- Replit-specific plugins for runtime error overlay, cartographer, and dev banner
- ESBuild for server bundling in production with selective dependency bundling
- TypeScript with strict mode and ESNext module resolution

**UI Dependencies**
- Radix UI component primitives for accessible, unstyled components
- Embla Carousel for potential carousel functionality
- date-fns for date manipulation and formatting
- Lucide React for icon system
- React Hook Form with Zod resolver for form validation (imported but minimal usage observed)