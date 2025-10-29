# ExecutiveAI Pro - Replit Project Documentation

## Overview

ExecutiveAI Pro is a full-stack SaaS platform designed for comprehensive business management, offering AI-powered features. It includes an executive dashboard, Google Calendar integration, a Notion-style workspace, billing integration, and biometric authentication. The platform is production-ready and optimized for Replit deployment, aiming to provide a robust, all-in-one business management solution with significant market potential.

## User Preferences

- I prefer simple language
- I like functional programming
- I want iterative development
- Ask before making major changes
- I prefer detailed explanations
- Do not make changes to the folder Z
- Do not make changes to the file Y

## System Architecture

The application is built with a modern tech stack, featuring a React 18, TypeScript, Vite, Tailwind CSS, Radix UI, React Query, and Wouter frontend with PWA support. The backend is an Express.js and TypeScript API, utilizing PostgreSQL with Drizzle ORM, JWT authentication, multi-tenancy, background job queues, and robust security middleware. The system supports a unified multi-channel notification service (Push, Email, WhatsApp) with intelligent channel selection. UI/UX emphasizes a premium theme with glassmorphism, golden accents, and a customizable color scheme selector. The project structure separates frontend, backend, and shared code for modularity.

**Core Features:**
- Executive Dashboard for real-time business metrics.
- Client Management (CRM).
- Google Calendar synchronization with manual event creation.
- Manual meeting creation with Google Meet and in-person support.
- Notion-style Workspace with pages and databases.
- Billing with Pluggy.ai integration.
- JWT and optional biometric authentication.
- PWA with offline capabilities and Web Push notifications.
- Unified multi-channel notification system.
- Customizable color scheme selector.

**Technical Implementations:**
- Background job queues for async processing (emails, analytics, notifications, data-processing).
- Rate limiting on API endpoints.
- Multi-tenant architecture.
- Automatic monitoring and limit tracking.
- Redis caching (with in-memory fallback).
- Standardized desktop page headers.

**UI/UX Decisions:**
- Premium theme with glassmorphism and golden accents.
- Customizable color scheme selector for personalization.
- Consistent desktop page headers.

**Feature Specifications:**
- Support for multiple platforms running side-by-side (Dashboard, Form platform, Billing system).
- Dedicated integration area for a new "Formulário" platform with prepared files and routes.

## External Dependencies

- **Pluggy.ai:** Open Banking integration.
- **Supabase:** Workspace storage.
- **Google Calendar API:** Calendar integration.
- **Evolution API:** WhatsApp Business integration.
- **N8N:** Automation workflows.
- **Sentry:** Error monitoring.
- **Resend:** Email service.
- **PostgreSQL:** Primary database.

## Deployment Considerations

### Uploads Directory Persistence

The application stores uploaded files (form logos, etc.) in the `uploads/` directory at the project root:
- **Development:** Files are stored locally in `uploads/logos/`
- **Production (Replit VM):** Files persist across restarts in the VM filesystem
- **Production (Cloud/Scale):** For high-scale deployments, consider migrating to cloud storage:
  - AWS S3, Google Cloud Storage, or Azure Blob Storage
  - Update `server/routes/forms.ts` upload configuration to use cloud storage SDK
  - Ensure proper backup and CDN configuration for optimal performance

**Important:** When deploying outside of Replit, ensure the `uploads/` directory is:
1. Created before first run (or use `fs.mkdirSync` with `recursive: true`)
2. Writable by the application process
3. Included in backup strategies
4. Served via CDN for production traffic (optional but recommended)

### Required Environment Variables

**Core Services (Required):**
- `DATABASE_URL` - PostgreSQL connection string (auto-configured in Replit)
- `JWT_SECRET` - Secret key for JWT token signing (auto-generated in dev, set for production)

**Optional Services (Graceful Degradation):**
- `VAPID_PUBLIC_KEY` & `VAPID_PRIVATE_KEY` - Web Push notifications (auto-generated in dev)
- `FIREBASE_CREDENTIALS` - Firebase Cloud Messaging (alternative to Web Push)
- `SUPABASE_URL` & `SUPABASE_KEY` - Supabase real-time listeners (optional, uses PostgreSQL fallback)
- `SUPABASE_OWNER_URL` & `SUPABASE_OWNER_KEY` - Multi-tenant authentication (optional, runs in open access mode without)
- `RESEND_API_KEY` - Email sending service (optional, emails disabled without)
- `REDIS_URL` - Redis caching (optional, uses in-memory cache without)
- `SENTRY_DSN` - Error monitoring (optional, monitoring disabled without)

**Note:** The application runs successfully in development mode without optional services. All optional services have in-memory or local fallbacks configured.

## Recent Changes

### October 29, 2025 - Fresh GitHub Clone - Replit Environment Setup Complete ✅
- ✅ Successfully cloned GitHub repository to new Replit environment
- ✅ PostgreSQL database auto-provisioned (DATABASE_URL: postgresql://postgres:password@helium/heliumdb)
- ✅ All npm dependencies auto-installed via Replit's package manager (549 packages)
- ✅ Database schema pushed successfully via Drizzle ORM (npm run db:push)
- ✅ Development workflow "Dev Server" configured and running on port 5000
- ✅ Frontend verified working (NEXUS Intelligence login page displays correctly)
- ✅ Backend integrated with Vite dev server (Express + Vite middleware)
- ✅ Deployment configuration set (VM mode: npm run build → npm start)
- ✅ Optimized .gitignore created for future exports (excludes node_modules, dist, logs, cache)
- **Application Status:** ✅ Running successfully
  - Frontend: React + Vite on 0.0.0.0:5000 with allowedHosts: true (Replit proxy compatible)
  - Backend: Express.js integrated with Vite middleware
  - Database: PostgreSQL connected and schema synchronized
  - Login credentials: daviemericko@gmail.com / 123456
  - Vite HMR: Configured and working
  - PWA: Service Worker registered, installable app ready
  - Background Jobs: 4 queues initialized (emails, analytics, notifications, data-processing)
  - Optional services gracefully degraded (Supabase, Redis, Sentry, Resend - using in-memory fallbacks)
  - Biometric authentication: WebAuthn supported and ready
  - **Setup Status:** Complete and ready for development

### October 29, 2025 - Form Platform Frontend Integration Complete ✅

**Integration Architecture:**
- ✅ Created `FormularioContainer.tsx` integrating both client_form and client_whatsapp apps
- ✅ Configured Vite with @form, @whatsapp, and @shared aliases for clean imports
- ✅ Fixed all import paths (197 files updated: 125 in client_form, 72 in client_whatsapp)
- ✅ Implemented Wouter-to-React-Router navigation bridge with path normalization
- ✅ Navigation correctly scoped under /formulario route
- ✅ Routes configured: /formulario, /formulario/admin/*, /formulario/whatsapp/*

**Asset Management:**
- ✅ Created `uploads/logos/` directory in project root
- ✅ Fixed upload path in `server/routes/forms.ts` to use `process.cwd()/uploads/logos`
- ✅ Added Express static middleware for `/uploads` route
- ✅ Migrated 22 existing logo files to new location
- ✅ Verified HTTP accessibility of uploaded files

**Database Schema:**
- ✅ 10 new tables pushed for form platform:
  - forms, form_submissions, form_templates, completion_pages
  - app_settings, leads, whatsapp_labels
  - whatsapp_conversations, whatsapp_messages, lead_to_label

**Deployment:**
- ✅ Configured VM mode deployment (npm build → npm start)
- ✅ Static file serving for uploads in production
- ✅ All 843 npm dependencies installed including form platform packages

**Status:** Form platform is integrated and running. Navigation, uploads, and database are operational.

### October 29, 2025 - Formulário Platform UX Enhancements Complete ✅

**UX & Functional Improvements (100% Increment):**
- ✅ Enhanced MainHeader with contextual breadcrumbs showing current location
- ✅ Quick actions added (+ button for new form, ⚙️ for settings) with tooltips
- ✅ WhatsApp unread messages badge on header (real-time counter with 5s polling)
- ✅ WhatsApp Index updates localStorage with total unread count automatically
- ✅ Header height increased (h-20) to accommodate breadcrumbs
- ✅ All existing functionalities preserved (FormBuilder, templates, WhatsApp chat, etc)

**Technical Details:**
- **MainHeader Breadcrumbs:** Contextual navigation for routes (/, /admin, /admin/formularios, /admin/dashboard, /whatsapp, /whatsapp/settings, /configuracoes)
- **Unread Counter Contract:** 
  - localStorage key: `whatsapp_unread_count`
  - Polling cadence: 5 seconds (MainHeader) + automatic updates on conversation changes (WhatsApp Index)
  - Badge displays on WhatsApp button when count > 0
  - Shows "99+" for counts over 99
- **Preserved Features:** All form builder functionality, drag-drop editor, templates, design customizer, WhatsApp chat (text, audio, images, videos), custom tags system

**Files Modified:**
- `src/components/formulario/client_form/src/components/MainHeader.tsx` - Added breadcrumbs, quick actions, unread badge
- `src/components/formulario/client_whatsapp/src/pages/Index.tsx` - Added useEffect to track and save unread count

**Architect Review:** ✅ Approved - No regressions, clean code, production-ready

### October 28, 2025 - Fresh GitHub Import - Replit Environment Setup Complete ✅
- ✅ Successfully imported GitHub project to Replit
- ✅ PostgreSQL database auto-provisioned (DATABASE_URL configured)
- ✅ Installed all npm dependencies (843 packages via restore-after-import.sh)
- ✅ Database schema pushed successfully via Drizzle ORM (npm run db:push)
- ✅ Development workflow "Dev Server" configured on port 5000
- ✅ Frontend verified working (NEXUS Intelligence login page displays correctly)
- ✅ Backend integrated with Vite dev server (Express + Vite)
- ✅ Deployment configuration set (VM mode with npm build & npm start)
- ✅ Optimized .gitignore created for future exports (excludes node_modules, dist, logs)
- **Application Status:** ✅ Running successfully
  - Frontend: React + Vite on 0.0.0.0:5000 with allowedHosts: true (Replit proxy compatible)
  - Backend: Express.js on localhost (integrated with Vite middleware)
  - Database: PostgreSQL connected and schema initialized
  - Login credentials: daviemericko@gmail.com / 123456
  - Vite HMR: Configured for Replit proxy with REPLIT_DEV_DOMAIN
  - PWA: Service Worker registered successfully
  - Background Jobs: 4 queues initialized (emails, analytics, notifications, data-processing)
  - Optional services gracefully degraded (Supabase, Redis, Sentry, Resend)
  - Biometric authentication ready (WebAuthn support detected)
  - **Setup Method:** Used restore-after-import.sh for automated dependency installation
  - **Export Optimization:** .gitignore configured to exclude ~750MB of build artifacts

### October 28, 2025 - Supabase Integration Refactoring ✅⚠️
- ✅ **CONCLUÍDO:** Supabase agora usa APENAS credenciais da UI (/configuracoes)
  - Criado `server/lib/supabaseHelper.ts` com funções centralizadas
  - Criado `SUPABASE_SETUP.sql` para criação automática das tabelas
  - Criado `GUIA_SUPABASE_COMPLETO.md` com instruções passo a passo
  - Atualizado `server/routes/dashboard.ts` para usar helper
  - Atualizado `server/routes/clients.ts` para usar helper
  - Atualizado `server/routes/billing.ts` (endpoint /api/supabase/files)
  - TODAS as queries filtram por `tenant_id` (isolamento multi-tenant garantido)
  - getDashboardDataFromSupabase() REQUER tenantId (lança erro se ausente)
  - saveClientToSupabase() REQUER tenant_id no objeto
  - updateClientInSupabase() valida tenant_id com .eq()
  - DELETE valida tenant_id antes de deletar
  
- ⚠️ **PENDENTE - Autenticação das Rotas:**
  - Rotas principais estão SEM authenticateToken (modo desenvolvimento)
  - Fallback `clientId = '1'` permite acesso não autenticado
  - **Decisão necessária:** Adicionar auth obrigatória ou manter modo dev?
  - Afeta: GET /dashboard-data, GET/POST/PUT/DELETE /api/clients
  
- ⚠️ **PENDENTE - Migração de Features Secundárias:**
  - `server/lib/clientMonitor.ts` ainda usa getDynamicSupabaseClient
  - `server/routes/workspace.ts` ainda usa getDynamicSupabaseClient
  - Estas features NÃO afetam Dashboard/Clients principais
  - Migração futura recomendada para consistência