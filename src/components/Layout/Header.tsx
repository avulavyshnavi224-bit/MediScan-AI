
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ActivityIcon, Bell, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const Header: React.FC = () => {
  const location = useLocation();
  const { user, signOut } = useAuth();
  
  return (
    <header className="bg-sidebar border-b border-border z-40 relative">
      <div className="healthcare-container">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <ActivityIcon className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-gradient">AICare</span>
          </Link>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary"></span>
            </Button>
            
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground mr-2">
                  {user.name}
                </span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex items-center gap-2"
                  onClick={() => signOut()}
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </Button>
              </div>
            ) : (
              <Link to="/signin">
                <Button>Sign In</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
