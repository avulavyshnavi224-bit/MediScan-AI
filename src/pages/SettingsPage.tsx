
import React from "react";
import { Container } from "@/components/ui/container";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BellRing, Moon, Sun, User, Shield, Bell } from "lucide-react";

const SettingsPage: React.FC = () => {
  return (
    <Container className="bg-black min-h-screen">
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-scale-in">
          <Card className="settings-glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-200">
                <User size={18} />
                <span>Account Settings</span>
              </CardTitle>
              <CardDescription className="text-gray-400">Manage your personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Email Address</label>
                <input 
                  type="email"
                  value="user@example.com"
                  className="w-full p-2 rounded-md bg-black/60 text-gray-200 border border-gray-700"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Name</label>
                <input 
                  type="text"
                  value="John Doe"
                  className="w-full p-2 rounded-md bg-black/60 text-gray-200 border border-gray-700"
                />
              </div>
              <Button className="w-full settings-btn hover:text-black">Update Profile</Button>
            </CardContent>
          </Card>
          
          <Card className="settings-glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-200">
                <BellRing size={18} />
                <span>Notification Settings</span>
              </CardTitle>
              <CardDescription className="text-gray-400">Control how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-200">
                  <Bell size={18} />
                  <span>Appointment Reminders</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked className="sr-only peer" readOnly />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-200">
                  <Bell size={18} />
                  <span>Medication Reminders</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked className="sr-only peer" readOnly />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-200">
                  <Bell size={18} />
                  <span>Health Tips</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" readOnly />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </CardContent>
          </Card>
          
          <Card className="settings-glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-200">
                <Shield size={18} />
                <span>Privacy & Security</span>
              </CardTitle>
              <CardDescription className="text-gray-400">Manage your security preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Button variant="outline" className="w-full settings-btn hover:text-black">Change Password</Button>
              </div>
              <div className="space-y-2">
                <Button variant="outline" className="w-full settings-btn hover:text-black">Two-Factor Authentication</Button>
              </div>
              <div className="space-y-2">
                <Button variant="outline" className="w-full text-destructive hover:text-black settings-btn">Delete Account</Button>
              </div>
            </CardContent>
          </Card>
          
          <Card className="settings-glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-200">
                <Sun size={18} />
                <span>Appearance</span>
              </CardTitle>
              <CardDescription className="text-gray-400">Customize how AICare looks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Theme</label>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="flex items-center justify-center gap-2 border-primary settings-btn hover:text-black">
                    <Moon size={16} />
                    <span>Dark</span>
                  </Button>
                  <Button variant="outline" className="flex items-center justify-center gap-2 settings-btn hover:text-black">
                    <Sun size={16} />
                    <span>Light</span>
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Font Size</label>
                <select className="w-full p-2 rounded-md bg-black/60 text-gray-200 border border-gray-700">
                  <option>Small</option>
                  <option selected>Medium</option>
                  <option>Large</option>
                </select>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Container>
  );
};

export default SettingsPage;
