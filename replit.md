# FocusFlow - ADHD Schedule Planner

## Overview

FocusFlow is a specialized daily schedule planner designed specifically for individuals with ADHD. The application helps users create focused, manageable routines through visual time blocking, break reminders, and completion tracking. It provides ADHD-friendly features like task chunking, visual cues, and progress monitoring to support better time management and productivity.

The system consists of a React-based frontend with drag-and-drop functionality and an Express.js backend with PostgreSQL database storage. Users can create custom schedules, manage task templates, track daily progress, and receive ADHD-specific productivity tips.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built with React and TypeScript, utilizing a modern component-based architecture:

- **UI Framework**: React with TypeScript, using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Drag and Drop**: React DnD with HTML5 and Touch backends for task scheduling interface
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

The application follows a modular component structure with reusable UI components, custom hooks for data fetching, and separation of concerns between presentation and business logic.

### Backend Architecture
The server-side uses Express.js with TypeScript for type safety:

- **Runtime**: Node.js with Express.js framework
- **API Design**: RESTful APIs with consistent error handling and logging middleware
- **Data Storage**: In-memory storage implementation with interface abstraction for easy migration to database
- **Validation**: Zod schemas for request/response validation
- **Development**: Hot reloading with Vite integration for seamless development experience

### Data Storage Solutions
The application uses a flexible storage architecture:

- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Design**: Normalized tables for schedules, time blocks, task templates, user preferences, and progress statistics
- **Migrations**: Drizzle Kit for database schema management
- **Connection**: Neon serverless PostgreSQL for cloud deployment

### Key Features and Design Patterns
- **ADHD-Focused Design**: Visual time blocking, color-coded categories, break reminders, and progress tracking
- **Drag-and-Drop Interface**: Intuitive task scheduling with visual feedback
- **Template System**: Reusable task templates for common activities
- **Progress Analytics**: Daily completion tracking and productivity insights
- **Responsive Design**: Mobile-friendly interface with touch support

### Data Models
The system manages several core entities:
- **Schedules**: Daily schedule containers with date-based organization
- **Time Blocks**: Individual scheduled tasks with duration, category, and completion status
- **Task Templates**: Reusable task definitions with estimated durations
- **User Preferences**: Customizable settings for working hours and notifications
- **Progress Stats**: Daily completion metrics and productivity analytics

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe SQL query builder and ORM
- **@tanstack/react-query**: Server state management and caching
- **react-dnd**: Drag and drop functionality with HTML5 and touch backends

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant management for components
- **lucide-react**: Icon library for consistent iconography

### Form and Validation
- **react-hook-form**: Performant form library with validation
- **@hookform/resolvers**: Validation resolvers for form handling
- **zod**: Schema validation library for type safety

### Development and Build Tools
- **vite**: Fast build tool and development server
- **typescript**: Type safety and enhanced developer experience
- **@replit/vite-plugin-***: Replit-specific development plugins
- **esbuild**: Fast JavaScript bundler for production builds

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx/tailwind-merge**: Conditional className handling
- **wouter**: Lightweight routing solution
- **nanoid**: Unique ID generation

The application is configured for deployment on Replit with specialized plugins for development experience and error handling.