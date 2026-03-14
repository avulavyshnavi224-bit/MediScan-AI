# AICare Wellness Hub - Project Structure & Documentation

Welcome to the **AICare Wellness Hub** project! This comprehensive web application allows users to store medical records, track health goals, analyze prescriptions using Google Gemini AI, generate targeted workouts and diet plans, and more. 

This document serves as an overview of the entire project folder, the tech stack, the directory structure, and essential environment variables.

---

## 🛠 Tech Stack
- **Frontend Framework**: React 18 with [Vite](https://vitejs.dev/)
- **Language**: TypeScript (`.ts`, `.tsx`)
- **Styling**: Tailwind CSS, PostCSS, and Radix UI (`shadcn-ui`) components
- **Routing**: React Router DOM v6
- **Database/Auth/Backend As A Service**: [Supabase](https://supabase.com/)
- **AI Integration**: Google Generative AI (`@google/generative-ai`) via the Gemini API
- **State Management**: React Query (`@tanstack/react-query`) or native React Context
- **Deployment**: Any static host (Vercel, Netlify, Lovable, etc.)

---

## 📁 Root Folder Overview

- `package.json` & `package-lock.json`
  - Defines project dependencies (React, UI libraries, Supabase clients, Google Gemini, etc.) and NPM scripts (`dev`, `build`, etc.).
- `vite.config.ts`
  - Configuration file for the Vite bundler. Sets up aliases (like `@/` pointing to `src/`) and React plugins.
- `tailwind.config.ts` & `postcss.config.js`
  - Configuration files for Tailwind CSS detailing theme customizations, keyframes, and the integration of Radix UI animations.
- `eslint.config.js`
  - ESLint configuration enforcing code quality and specific React frontend rules.
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`
  - TypeScript compiler settings for the frontend and node environment respectively.
- `.env`
  - Critical file storing your local environment variables (API keys, Supabase URLs). **Keep this excluded from version control!**
- `index.html`
  - The main HTML template where the React application mounts.

---

## 📂 `src/` Directory Breakdown

The `src/` directory contains all source code, business logic, components, and pages.

### 1. `components/`
Contains reusable UI components and feature-specific components:
- **`Layout/`**: Standard page wrappers, Headers, Navigation bars, and Footer elements.
- **`ui/`**: General reusable Shadcn/Radix components (Buttons, Modals, Sliders, Cards, etc.)
- **`Prescription/`**: Components responsible for the image uploading flow, rendering prescription analysis tabs, and displaying Gemini's output.
- **`TodoList/`**: To-do item tracking components generated from prescriptions.
- **`Workout/`**: Components targeting the generated workout and movement plans.

### 2. `pages/`
Contains the core "Views" connected directly to React Router:
- `Home.tsx` - The landing dashboard of the application.
- `Auth.tsx` - User login/registration views integrating Supabase Auth.
- `Files.tsx` - A view for managing physical documents (like invoices, prescriptions).
- `Prescriptions.tsx` - A specialized dashboard to view and upload prescriptions.
- `Profile.tsx` - Allows users to manage their settings.
- `TodosPage.tsx` - The global view for personal tasks.
- `WorkoutsPage.tsx` - Displays saved workout routines.

### 3. `services/`
Contains functions strictly focused on data-fetching, third-party integrations, and business logic:
- `aiService.ts` - Top-level logic for processing images and routing tasks to the appropriate AI engine.
- `geminiService.ts` - Contains handlers calling Google's Gemini Models (`gemini-1.5-flash`), formatting Prompts for the AI, and parsing the JSON outputs. 
- `medicalRecordService.ts` - Functions to upload, organize, and fetch medical files using Supabase Storage and database tables.

### 4. `integrations/`
- `supabase/client.ts` - Initializes the `supabase` instance with credentials from environment variables. Often exports hooks/wrappers for use inside React components.

### 5. `contexts/` & `hooks/`
- Contain global application states (like authentication state Context) and custom generic React reusable hooks respectively.

### 6. `lib/`
- General utilities (like `utils.ts` for handling Tailwind CSS class merging using `clsx` and `tailwind-merge`).

### 7. Root App Files (`src/main.tsx` & `src/App.tsx`)
- `main.tsx` mounts the application to the DOM.
- `App.tsx` contains the standard React Router setup, wrapping the different `pages/` views inside the Navigation layout.

---

## ☁️ `supabase/` Directory Breakdown

This directory natively links with the Supabase CLI:
- **`functions/`**: Contains deployed Edge Functions (serverless TypeScript endpoints logic) hosted safely on Supabase's infrastructure. In early versions, prescription tasks were routed securely through a function here (e.g. `analyze-prescription`).

---

## 🔑 Environment Variables Setup

For the application to function locally without crashing, the following values must be placed into a `.env` file at the root:

```env
# Required for user authentication, file storage, and data querying
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY

# Required for the AI Prescription analysis to work natively from the UI
VITE_GEMINI_API_KEY=YOUR_GOOGLE_GEMINI_API_KEY
```
