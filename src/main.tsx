
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from "@clerk/clerk-react";
import App from './App.tsx';
import './index.css';

// Get the Clerk publishable key from environment variables
const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

// Check if the key is the default placeholder value
const isDefaultKey = CLERK_PUBLISHABLE_KEY === "pk_test_replace_with_your_actual_clerk_publishable_key" || 
                     CLERK_PUBLISHABLE_KEY === "your_clerk_publishable_key";

if (!CLERK_PUBLISHABLE_KEY) {
  console.error("Missing Clerk Publishable Key in .env file");
} else if (isDefaultKey) {
  console.warn("You are using the default Clerk Publishable Key placeholder. Please update it in your .env file with your actual key from the Clerk dashboard.");
}

createRoot(document.getElementById("root")!).render(
  <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
    <App />
  </ClerkProvider>
);
