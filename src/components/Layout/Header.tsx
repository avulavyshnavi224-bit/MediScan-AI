
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ActivityIcon, Calendar, FileText, User } from "lucide-react";

const Header: React.FC = () => {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path ? "text-healthcare-600 border-b-2 border-healthcare-500" : "text-gray-600 hover:text-healthcare-500";
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="healthcare-container">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <ActivityIcon className="h-8 w-8 text-healthcare-500" />
            <span className="text-2xl font-bold text-healthcare-700">AICare</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`flex items-center space-x-2 py-4 ${isActive("/")}`}>
              <ActivityIcon size={18} />
              <span>Dashboard</span>
            </Link>
            <Link to="/appointments" className={`flex items-center space-x-2 py-4 ${isActive("/appointments")}`}>
              <Calendar size={18} />
              <span>Appointments</span>
            </Link>
            <Link to="/prescriptions" className={`flex items-center space-x-2 py-4 ${isActive("/prescriptions")}`}>
              <FileText size={18} />
              <span>Prescriptions</span>
            </Link>
            <Link to="/profile" className={`flex items-center space-x-2 py-4 ${isActive("/profile")}`}>
              <User size={18} />
              <span>Profile</span>
            </Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button className="healthcare-button-primary">Sign In</button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="grid grid-cols-4 gap-1">
          <Link to="/" className={`flex flex-col items-center justify-center p-2 ${location.pathname === "/" ? "text-healthcare-500" : "text-gray-500"}`}>
            <ActivityIcon size={20} />
            <span className="text-xs mt-1">Home</span>
          </Link>
          <Link to="/appointments" className={`flex flex-col items-center justify-center p-2 ${location.pathname === "/appointments" ? "text-healthcare-500" : "text-gray-500"}`}>
            <Calendar size={20} />
            <span className="text-xs mt-1">Appointments</span>
          </Link>
          <Link to="/prescriptions" className={`flex flex-col items-center justify-center p-2 ${location.pathname === "/prescriptions" ? "text-healthcare-500" : "text-gray-500"}`}>
            <FileText size={20} />
            <span className="text-xs mt-1">Prescriptions</span>
          </Link>
          <Link to="/profile" className={`flex flex-col items-center justify-center p-2 ${location.pathname === "/profile" ? "text-healthcare-500" : "text-gray-500"}`}>
            <User size={20} />
            <span className="text-xs mt-1">Profile</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
