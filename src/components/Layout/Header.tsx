
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ActivityIcon, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { UserButton } from "@clerk/clerk-react";

const Header: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();
  
  return (
    <header className="bg-sidebar/70 backdrop-blur-lg border-b border-border z-40 sticky top-0">
      <div className="healthcare-container">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <ActivityIcon className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-gradient">AICare</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary"></span>
            </Button>
            
            {user && (
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground mr-2 hidden md:inline-block">
                  {user.name}
                </span>
                <UserButton
                  appearance={{
                    elements: {
                      userButtonAvatarBox: "h-9 w-9 border border-border",
                    }
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
