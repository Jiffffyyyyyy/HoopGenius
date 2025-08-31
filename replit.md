# BasketballGPT Chat Application

## Overview

BasketballGPT is a humorous chat application that provides over-the-top basketball roasts in response to user messages. The application features a themed basketball interface where users interact with an AI that generates exaggerated, playful basketball-related responses. The system tracks chat sessions and maintains playful statistics like "roasts survived" and "ego remaining" to enhance the gaming experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives for consistent, accessible design
- **Styling**: Tailwind CSS with custom basketball-themed color scheme and animations
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Component Structure**: Modular chat components including message bubbles, typing indicators, input controls, and statistics overlays

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for chat sessions, messages, and statistics
- **Error Handling**: Centralized error middleware with structured error responses
- **Development**: Hot reload with Vite integration for seamless development experience

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Design**: Separate tables for users, chat sessions, messages, and chat statistics
- **Fallback Storage**: In-memory storage implementation for development/testing
- **Connection**: Neon Database serverless PostgreSQL for production deployment

### Authentication and Authorization
- **Current State**: Basic user schema defined but authentication not fully implemented
- **Planned Architecture**: Session-based authentication with PostgreSQL session storage
- **User Management**: Username/password based system with encrypted password storage

### External Dependencies
- **AI Service**: OpenAI GPT integration for generating basketball roast responses
- **Database Provider**: Neon Database for serverless PostgreSQL hosting
- **Development Tools**: Replit-specific plugins for development environment integration
- **Font Services**: Google Fonts for typography (multiple font families loaded)

### Key Design Decisions

**Monorepo Structure**: The application uses a shared TypeScript configuration across client, server, and shared modules, enabling type safety and code reuse between frontend and backend.

**Theme-Driven UI**: Custom basketball-themed design system with orange primary colors, dark backgrounds, and playful animations to match the humorous basketball roast concept.

**Type-Safe Database**: Drizzle ORM provides compile-time type safety for database operations, with Zod schemas for runtime validation of API requests and responses.

**Modular Component Architecture**: React components are organized by feature (chat functionality) with reusable UI primitives, making the codebase maintainable and extensible.

**Development-Focused Tooling**: Extensive use of development tools including hot reload, error overlays, and Replit integration for an optimal development experience.