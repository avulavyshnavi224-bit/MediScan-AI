
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from "@clerk/clerk-react";
import { Toaster } from 'sonner';
import App from './App.tsx';
import './index.css';
import { toast } from 'sonner';

const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!CLERK_PUBLISHABLE_KEY || CLERK_PUBLISHABLE_KEY === 'pk_test_YOUR_ACTUAL_PUBLISHABLE_KEY_HERE') {
  toast.error("Missing Clerk Publishable Key", {
    description: "Please set your VITE_CLERK_PUBLISHABLE_KEY in the .env file. Visit https://go.clerk.com/lovable to get your key.",
    duration: 10000
  });
}

createRoot(document.getElementById("root")!).render(
  <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
    <>
      <App />
      <Toaster richColors position="top-right" />
    </>
  </ClerkProvider>
);
