# Edge AI Inference System

## Overview

This is a full-stack web application for managing edge AI deployments, monitoring devices, and tracking inference performance. The system simulates an edge computing environment where AI models (primarily TensorFlow Lite models for image classification) are deployed to multiple edge devices. It provides real-time monitoring, performance analytics, and model management capabilities through a modern web interface.

The application is designed for easy local development with in-memory storage (no database setup required) and features real-time updates via WebSocket connections.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, built using Vite as the build tool.

**UI Component System**: Utilizes shadcn/ui component library built on top of Radix UI primitives, providing a consistent design system with support for light/dark themes. TailwindCSS handles all styling with a custom theme configuration defined in `tailwind.config.ts`.

**Design Philosophy**: System-based approach inspired by Linear and Vercel Dashboard aesthetics, prioritizing dense information architecture with clear visual hierarchy. Uses Inter for primary text and JetBrains Mono for monospace elements (metrics, device IDs).

**Routing**: Wouter library for client-side routing, providing navigation between Dashboard, Devices, Models, Analytics, and Settings pages.

**State Management**: TanStack Query (React Query) for server state management with aggressive caching (`staleTime: Infinity`). WebSocket hook (`useWebSocket`) manages real-time data updates from the server.

**Real-time Updates**: Custom WebSocket integration provides live metrics updates, device status changes, and inference logging without polling.

**Key Pages**:
- Dashboard: Real-time metrics, latency charts, device cards, model comparison, and deployment timeline
- Devices: Fleet management with search/filter capabilities
- Models: AI model library with performance comparisons
- Analytics: Detailed performance insights and historical data visualization
- Settings: Platform configuration options

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**Development Setup**: Vite middleware in development mode enables HMR (Hot Module Reload) for the frontend while serving the API. In production, serves static built assets.

**API Structure**: RESTful API with endpoints organized in `server/routes.ts`:
- `/api/devices` - Device CRUD operations and status management
- `/api/models` - Model management and versioning
- `/api/deployments` - Deployment tracking and history
- `/api/inferences` - Inference logging and statistics
- `/api/health` - Health check endpoint

**Data Storage**: In-memory storage implementation (`MemStorage` class in `server/storage.ts`) implementing the `IStorage` interface. This design allows easy swapping to a persistent database (like PostgreSQL with Drizzle ORM, which is already included in dependencies) without changing business logic.

**ML Inference Simulation**: `server/inference.ts` simulates TensorFlow Lite model inference with realistic latency variations, confidence scores, and ImageNet-like class predictions. Supports both original and quantized model variants.

**WebSocket Server**: Implemented in `server/websocket.ts` using the `ws` library, broadcasting periodic updates for metrics and device status to all connected clients.

**Request Logging**: Custom middleware logs all API requests with duration tracking and response preview.

### Data Models

Defined in `shared/schema.ts` using Zod for validation:

- **User**: Basic user authentication structure
- **Device**: Edge device with status, resource usage (CPU/memory), power status, and sync information
- **Model**: AI model metadata including version, type (Original/Quantized), size, accuracy, and status
- **Deployment**: Tracks model deployments to specific devices with status and timestamps
- **InferenceLog**: Individual inference records with latency, success status, and predictions

The schema uses Zod for runtime validation and TypeScript type inference, ensuring type safety across the stack.

### Build and Deployment Strategy

**Development**: Single command (`npm run dev`) starts the Express server with Vite middleware, enabling full-stack development with HMR.

**Production Build**: Two-stage process:
1. Vite builds the frontend into `dist/public`
2. esbuild bundles the server code into `dist/index.js`

**Container Support**: While the application runs natively in Node.js, the README mentions Podman/container deployment support for production edge device simulation scenarios.

## External Dependencies

### Core Framework Dependencies
- **React 18**: Frontend UI framework
- **Express**: Backend web server
- **Vite**: Frontend build tool and dev server
- **TypeScript**: Type safety across the entire stack

### UI Component Libraries
- **Radix UI**: Unstyled, accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- **shadcn/ui**: Pre-styled component system built on Radix UI
- **TailwindCSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **class-variance-authority & clsx**: Conditional class name utilities

### Data Visualization
- **Recharts**: Charts and graphs for analytics and real-time metrics

### State and Data Management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management
- **Zod**: Schema validation and TypeScript type inference
- **date-fns**: Date formatting and manipulation

### Real-time Communication
- **ws (WebSocket)**: Real-time bidirectional communication between server and clients

### Database and ORM (Configured but Not Used)
- **Drizzle ORM**: Type-safe SQL ORM (included in dependencies for future migration from in-memory storage)
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver
- **drizzle-zod**: Zod schema generation from Drizzle schemas

Note: While Drizzle and PostgreSQL dependencies are present, the current implementation uses in-memory storage. The architecture is designed to easily migrate to PostgreSQL by implementing the same `IStorage` interface with Drizzle queries.

### Routing and Navigation
- **wouter**: Lightweight client-side routing library

### Development Tools
- **tsx**: TypeScript execution for development server
- **esbuild**: Fast JavaScript/TypeScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development enhancements