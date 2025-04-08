
import React, { createContext, useContext } from "react";
import { useUser, useAuth as useClerkAuth, SignInProps } from "@clerk/clerk-react";

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  signIn: (params: SignInProps) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user: clerkUser, isLoaded } = useUser();
  const { signIn, signOut } = useClerkAuth();
  
  // Transform Clerk user to our app's user format
  const user = clerkUser ? {
    id: clerkUser.id,
    name: clerkUser.fullName || clerkUser.username || clerkUser.firstName || "",
    email: clerkUser.primaryEmailAddress?.emailAddress || ""
  } : null;

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        isLoading: !isLoaded, 
        signIn: async (params) => {
          await signIn(params);
        },
        signOut: async () => {
          await signOut();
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
