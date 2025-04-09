
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { SignedIn, SignedOut, SignIn as ClerkSignIn, SignUp as ClerkSignUp } from "@clerk/clerk-react";
import { ActivityIcon } from "lucide-react";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import Appointments from "./pages/Appointments";
import Prescriptions from "./pages/Prescriptions";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import TodosPage from "./pages/TodosPage";
import WorkoutsPage from "./pages/WorkoutsPage";
import SettingsPage from "./pages/SettingsPage";
import Files from "./pages/Files";
import { useAuth } from "./contexts/AuthContext";

const queryClient = new QueryClient();

// Protected route component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) return null;
  
  if (!user) {
    return <Navigate to="/sign-in" replace />;
  }
  
  return <Layout>{children}</Layout>;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/sign-in" element={
        <div className="min-h-screen flex flex-col justify-center items-center bg-background p-4">
          <div className="glass-card p-8 w-full max-w-md animate-scale-in">
            <div className="text-center mb-8">
              <div className="inline-flex items-center mb-4">
                <ActivityIcon className="h-10 w-10 text-primary mr-2" />
                <h1 className="text-3xl font-bold text-gradient">AICare</h1>
              </div>
              <p className="text-muted-foreground">Sign in to access your health dashboard</p>
            </div>
            <ClerkSignIn 
              appearance={{
                elements: {
                  rootBox: "w-full",
                  card: "shadow-none p-0 border-0 bg-transparent",
                  headerTitle: "text-2xl font-bold text-foreground hidden",
                  headerSubtitle: "text-muted-foreground hidden",
                  formButtonPrimary: "bg-primary hover:bg-primary/90 text-primary-foreground",
                  formFieldLabel: "text-foreground",
                  formFieldInput: "bg-background border border-input text-foreground",
                  footerAction: "text-primary",
                  identityPreview: "bg-background border border-input",
                  formResendCodeLink: "text-primary"
                }
              }}
              redirectUrl="/"
            />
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
      } />
      <Route path="/sign-up" element={
        <div className="min-h-screen flex flex-col justify-center items-center bg-background p-4">
          <div className="glass-card p-8 w-full max-w-md animate-scale-in">
            <div className="text-center mb-8">
              <div className="inline-flex items-center mb-4">
                <ActivityIcon className="h-10 w-10 text-primary mr-2" />
                <h1 className="text-3xl font-bold text-gradient">AICare</h1>
              </div>
              <p className="text-muted-foreground">Create an account to get started</p>
            </div>
            <ClerkSignUp 
              appearance={{
                elements: {
                  rootBox: "w-full",
                  card: "shadow-none p-0 border-0 bg-transparent",
                  headerTitle: "text-2xl font-bold text-foreground hidden",
                  headerSubtitle: "text-muted-foreground hidden",
                  formButtonPrimary: "bg-primary hover:bg-primary/90 text-primary-foreground",
                  formFieldLabel: "text-foreground",
                  formFieldInput: "bg-background border border-input text-foreground",
                  footerAction: "text-primary",
                  identityPreview: "bg-background border border-input",
                  formResendCodeLink: "text-primary"
                }
              }}
              redirectUrl="/"
            />
            <div className="mt-6 text-center text-sm">
              <p className="text-muted-foreground">
                Already have an account?{" "}
                <a href="/sign-in" className="text-primary hover:underline">
                  Sign in
                </a>
              </p>
            </div>
          </div>
        </div>
      } />
      <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      <Route path="/appointments" element={<ProtectedRoute><Appointments /></ProtectedRoute>} />
      <Route path="/prescriptions" element={<ProtectedRoute><Prescriptions /></ProtectedRoute>} />
      <Route path="/todos" element={<ProtectedRoute><TodosPage /></ProtectedRoute>} />
      <Route path="/workouts" element={<ProtectedRoute><WorkoutsPage /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/files" element={<ProtectedRoute><Files /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
