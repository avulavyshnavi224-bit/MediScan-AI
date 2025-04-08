
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { SignIn as ClerkSignIn } from "@clerk/clerk-react";
import { ActivityIcon, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const { user, isLoading } = useAuth();
  const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

  // If user is already signed in, redirect to home
  React.useEffect(() => {
    if (user && !isLoading) {
      navigate("/");
    }
  }, [user, navigate, isLoading]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-background p-4">
      <div className="glass-card p-8 w-full max-w-md animate-scale-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center mb-4">
            <ActivityIcon className="h-10 w-10 text-primary mr-2" />
            <h1 className="text-3xl font-bold text-gradient">AICare</h1>
          </div>
          <p className="text-muted-foreground">Sign in to access your health dashboard</p>
        </div>
        
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Configuration Required</AlertTitle>
          <AlertDescription>
            Please replace the Clerk publishable key in your .env file with your actual key from the Clerk dashboard at https://dashboard.clerk.com/
          </AlertDescription>
        </Alert>
        
        <div className="mt-6 text-center text-sm">
          <p className="text-muted-foreground">
            Don't have an account?{" "}
            <a href="/sign-up" className="text-primary hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
