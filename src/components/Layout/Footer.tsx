
import React from "react";
import { ActivityIcon } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-10 pb-16 md:pb-6">
      <div className="healthcare-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <ActivityIcon className="h-6 w-6 text-healthcare-500" />
              <span className="text-xl font-bold text-healthcare-700">AICare</span>
            </div>
            <p className="text-gray-600 mb-4">
              AI-driven healthcare solutions for better patient outcomes.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Features</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">AI Prescription Analysis</a></li>
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">Doctor Appointments</a></li>
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">Health To-do Lists</a></li>
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">Workout Plans</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">About Us</a></li>
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">Careers</a></li>
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">Blog</a></li>
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">Terms of Service</a></li>
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">Cookie Policy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-healthcare-500">HIPAA Compliance</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-10 border-t border-gray-200 pt-6">
          <p className="text-gray-500 text-sm text-center">
            &copy; {new Date().getFullYear()} AICare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
