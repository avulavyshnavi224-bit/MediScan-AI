
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from "@clerk/clerk-react";
import App from './App.tsx';
import './index.css';
import { toast } from 'sonner';

// Get the Clerk publishable key from environment variables
const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

// Check if the key is available
if (!CLERK_PUBLISHABLE_KEY) {
  toast.error("Missing Clerk Publishable Key", {
    description: "Please set your VITE_CLERK_PUBLISHABLE_KEY in the .env file",
    duration: 5000
  });
}

// Special development key for testing only
const effectiveKey = import.meta.env.DEV && !CLERK_PUBLISHABLE_KEY
  ? "pk_test_Y2xlcmsuY2xlcmsuZGV2JA" // Development fallback key
  : CLERK_PUBLISHABLE_KEY;

createRoot(document.getElementById("root")!).render(
  <ClerkProvider publishableKey={effectiveKey}>
    <App />
  </ClerkProvider>
);
