
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "@/components/UI/LoadingSpinner";
import { useAuth } from "@/contexts/AuthContext";

const Index: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  useEffect(() => {
    // Redirect to the Home page if signed in, otherwise to sign in
    if (user) {
      navigate("/");
    } else {
      navigate("/signin");
    }
  }, [navigate, user]);
  
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner size="lg" />
        <p className="mt-4 text-gray-600">Loading AICare...</p>
      </div>
    </div>
  );
};

export default Index;
