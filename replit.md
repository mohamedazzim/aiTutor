# EduTutor AI

## Overview

EduTutor AI is an educational learning assistant that provides instant text-based answers to any question with optional AI-generated video tutorials. The system uses intelligent complexity analysis to recommend video content based on the nature of each answer, creating a scalable, cost-efficient learning platform that adapts to different learning styles.

**Core Value Proposition:**
- Instant text responses to any educational question
- Smart video recommendations (optional/recommended/essential) based on answer complexity
- User-initiated video generation to minimize costs
- Zero infrastructure cost at MVP scale using free-tier services

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript
- Vite for build tooling and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management
- Tailwind CSS for styling with shadcn/ui component library

**Design System:**
- Inspired by Linear, Notion, and educational platforms
- Focus on readability, contextual emphasis, and progressive disclosure
- Custom color palette supporting light/dark modes
- Typography: Inter for UI, JetBrains Mono for code blocks
- Component variants using class-variance-authority for consistent styling

**Key Design Decisions:**
- **Component-based architecture**: Modular UI components in `client/src/components/`
- **Theme support**: Context-based theme provider with localStorage persistence
- **Path aliases**: Simplified imports using `@/` for client code and `@shared/` for shared types
- **Responsive design**: Mobile-first approach with utility-focused styling

### Backend Architecture

**Technology Stack:**
- Node.js 20 with Express.js
- TypeScript for type safety
- ESM modules throughout the codebase

**API Design:**
- RESTful endpoints with `/api` prefix
- Validation using Zod schemas with drizzle-zod integration
- Centralized error handling with formatted error responses

**Key Design Decisions:**
- **Stateless API**: Session-less design for simplicity at MVP stage
- **In-memory storage**: MemStorage implementation for development (designed to be replaced with Drizzle ORM + PostgreSQL)
- **Fail-fast validation**: Request validation before expensive AI operations to prevent orphaned data
- **Logging middleware**: Request/response logging for debugging and monitoring

### Data Layer

**Database Schema (Drizzle ORM):**

1. **Users table**: Authentication and user management
   - id, username, password (hashed)

2. **Questions table**: User-submitted questions
   - id, userId (optional), text, createdAt

3. **Answers table**: AI-generated responses with complexity metadata
   - id, questionId, text, wordCount, complexityScore
   - buttonPriority (optional/recommended/essential)
   - buttonCopy, videoJobId, createdAt

4. **Video jobs table**: Async video generation tracking
   - id, answerId, status, progress, outputUrl, error
   - startedAt, finishedAt

**Design Decisions:**
- **PostgreSQL**: Selected for JSONB support, reliability, and Drizzle compatibility
- **UUID primary keys**: Uses `gen_random_uuid()` for distributed-friendly identifiers
- **Nullable userId**: Allows anonymous questions for MVP
- **Separate video jobs**: Decouples video generation from answers for async processing
- **Complexity metadata**: Stores analysis results to avoid recomputation

### AI Integration

**Google Gemini API:**
- Model: gemini-2.5-flash
- Free tier: 1,500 requests/day
- Purpose: Text answer generation

**Complexity Analysis Algorithm:**
- **Base score**: Word count (0-100 scale)
- **Modifiers**: Code blocks (+25), step-by-step instructions (+15), lists (+10), technical terms (+15), math (+10)
- **Output**: Complexity score, button priority, recommended button copy, estimated video length

**Design Decisions:**
- **Answer-first generation**: Generate AI response before database persistence to avoid orphaned questions
- **Heuristic-based analysis**: Pattern matching for code, lists, steps, and technical content
- **Three-tier priority system**: Maps complexity to UI prominence (optional/recommended/essential)
- **Cost optimization**: Video generation only on user request, not automatic

### Planned External Dependencies

**Video Generation (Not Yet Implemented):**
- Remotion for React-based video rendering
- Coqui TTS for text-to-speech narration
- Cloudflare R2 for video storage

**Queue System (Not Yet Implemented):**
- Upstash Redis for job queuing
- Free tier: 10K commands/day

**Hosting:**
- Vercel for frontend (free tier)
- Backend deployment strategy TBD

## External Dependencies

### Core Services

1. **Google Gemini API** (@google/genai)
   - Text generation and question answering
   - Free tier: 1,500 requests/day
   - API key required via `GEMINI_API_KEY` environment variable

2. **Neon Database** (@neondatabase/serverless)
   - PostgreSQL hosting (serverless)
   - Free tier: 500MB storage, 5GB bandwidth
   - Connection string via `DATABASE_URL` environment variable
   - Used with Drizzle ORM for type-safe database access

3. **Drizzle ORM** (drizzle-orm, drizzle-kit)
   - Type-safe PostgreSQL queries
   - Schema definition and migrations
   - Zod integration for runtime validation

### UI Component Library

- **Radix UI**: Headless component primitives (@radix-ui/react-*)
  - 20+ components for accessible, unstyled UI building blocks
  - Customized with Tailwind CSS via shadcn/ui patterns

### Development Tools

- **Vite**: Fast development server and build tool
- **Replit Plugins**: Runtime error overlay, cartographer, dev banner
- **TypeScript**: Static typing across full stack
- **ESBuild**: Production bundling for backend

### Future Integrations (Planned)

- Remotion for video rendering
- Coqui TTS for audio narration
- Cloudflare R2 for object storage
- Upstash Redis for job queuing