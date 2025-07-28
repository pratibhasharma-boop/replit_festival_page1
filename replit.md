# Festival Charity Platform

## Overview

This is a full-stack web application built for a festival charity platform that enables users to donate during Indian festivals. The application features a modern React frontend with a Node.js/Express backend, using PostgreSQL for data persistence and Drizzle ORM for database operations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Full-Stack Architecture
The application follows a traditional client-server architecture with clear separation between frontend and backend concerns. The codebase is organized into distinct directories for client-side code, server-side logic, and shared utilities.

### Technology Stack
- **Frontend**: React 18 with TypeScript, Vite for build tooling
- **Backend**: Node.js with Express framework
- **Database**: PostgreSQL with Drizzle ORM
- **UI Framework**: Tailwind CSS with shadcn/ui components
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing

## Key Components

### Frontend Architecture
- **Component-Based Design**: Uses React functional components with hooks
- **UI Components**: Leverages shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Build System**: Vite with TypeScript support and development features

### Backend Architecture
- **RESTful API**: Express.js server with structured route handling
- **Data Layer**: Drizzle ORM with type-safe database operations
- **Storage Strategy**: Implements both in-memory storage (development) and PostgreSQL (production)
- **Error Handling**: Centralized error handling with proper HTTP status codes

### Database Schema
The application uses three main entities:
- **Users**: Basic user authentication system
- **Email Subscriptions**: Newsletter subscription management
- **Contact Messages**: Contact form submissions

### API Endpoints
- `POST /api/subscribe` - Email newsletter subscription
- `POST /api/contact` - Contact form submission

## Data Flow

### Client-Server Communication
1. Frontend makes HTTP requests using fetch API through custom apiRequest utility
2. TanStack Query manages caching, loading states, and error handling
3. Backend validates requests using Zod schemas
4. Database operations performed through Drizzle ORM
5. Responses formatted as JSON with appropriate HTTP status codes

### Data Validation
- Frontend and backend share TypeScript types through the shared directory
- Zod schemas ensure type safety and validation consistency
- Input validation occurs at both client and server levels

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless driver
- **drizzle-orm**: Type-safe ORM for database operations
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Accessible UI primitives
- **wouter**: Lightweight client-side routing
- **zod**: Schema validation library

### Development Dependencies
- **Vite**: Fast build tool with HMR support
- **TypeScript**: Type safety across the application
- **Tailwind CSS**: Utility-first CSS framework
- **ESBuild**: Fast JavaScript bundler for production builds

## Deployment Strategy

### Build Process
- Frontend: Vite builds optimized production assets to `dist/public`
- Backend: ESBuild bundles server code to `dist/index.js`
- Database: Drizzle migrations managed through `drizzle-kit`

### Environment Configuration
- Database connection via `DATABASE_URL` environment variable
- Development and production modes with different configurations
- Replit-specific optimizations for the platform environment

### Scalability Considerations
- Stateless server design enables horizontal scaling
- Database connection pooling through Neon serverless
- CDN-ready static asset organization
- Memory-efficient storage interface for development testing

The application is designed to be easily deployable on various platforms while maintaining development simplicity through the dual storage strategy (in-memory for development, PostgreSQL for production).