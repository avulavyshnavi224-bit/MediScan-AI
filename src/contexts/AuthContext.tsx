
import React, { createContext, useContext } from "react";
import { useUser, useAuth as useClerkAuth } from "@clerk/clerk-react";
import { toast } from "sonner";

type User = {
  id: string;
  name: string;
  email: string;
  profileImageUrl?: string;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user: clerkUser, isLoaded } = useUser();
  const { signOut } = useClerkAuth();
  
  // Transform Clerk user to our app's user format
  const user = clerkUser ? {
    id: clerkUser.id,
    name: clerkUser.fullName || clerkUser.username || clerkUser.firstName || "",
    email: clerkUser.primaryEmailAddress?.emailAddress || "",
    profileImageUrl: clerkUser.imageUrl
  } : null;

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        isLoading: !isLoaded, 
        signOut: async () => {
          try {
            await signOut();
            toast.success("Signed out successfully");
          } catch (error) {
            console.error("Error signing out:", error);
            toast.error("Failed to sign out");
          }
        }
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
