
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from "@clerk/clerk-react";
import App from './App.tsx';
import './index.css';

// Get the Clerk publishable key from environment variables
const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

// Check if the key is the default placeholder value
const isDefaultKey = CLERK_PUBLISHABLE_KEY === "pk_test_your_actual_publishable_key_here" || 
                     !CLERK_PUBLISHABLE_KEY || 
                     CLERK_PUBLISHABLE_KEY.includes("your_actual") ||
                     CLERK_PUBLISHABLE_KEY.includes("replace_with");

if (!CLERK_PUBLISHABLE_KEY) {
  console.error("Missing Clerk Publishable Key in .env file");
} else if (isDefaultKey) {
  console.warn("You are using the default Clerk Publishable Key placeholder. Please update it in your .env file with your actual key from the Clerk dashboard at https://dashboard.clerk.com/");
}

// If it's a development environment and using a default key, use a mock key
// This ensures the app can still render for demonstration purposes
const effectiveKey = import.meta.env.DEV && isDefaultKey 
  ? "pk_test_Y2xlcmsuY2xlcmsuZGV2JA" // Special mock key for development only
  : CLERK_PUBLISHABLE_KEY;

createRoot(document.getElementById("root")!).render(
  <ClerkProvider publishableKey={effectiveKey}>
    <App />
  </ClerkProvider>
);
