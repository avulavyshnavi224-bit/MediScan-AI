
import React from "react";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, FileText, Heart, User } from "lucide-react";

const Profile: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="healthcare-container py-8">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="w-full md:w-1/3 lg:w-1/4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col items-center">
                    <Avatar className="h-24 w-24 mb-4">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-healthcare-100 text-healthcare-800 text-xl">JD</AvatarFallback>
                    </Avatar>
                    <h2 className="text-xl font-semibold">John Doe</h2>
                    <p className="text-gray-500 mb-4">john.doe@example.com</p>
                    
                    <div className="w-full space-y-2 mt-2">
                      <div className="flex items-center p-2 rounded-md hover:bg-gray-100 transition-colors">
                        <User className="h-5 w-5 mr-3 text-gray-600" />
                        <span>Personal Information</span>
                      </div>
                      <div className="flex items-center p-2 rounded-md hover:bg-gray-100 transition-colors">
                        <Calendar className="h-5 w-5 mr-3 text-gray-600" />
                        <span>Appointments</span>
                      </div>
                      <div className="flex items-center p-2 rounded-md hover:bg-gray-100 transition-colors">
                        <FileText className="h-5 w-5 mr-3 text-gray-600" />
                        <span>Prescriptions</span>
                      </div>
                      <div className="flex items-center p-2 rounded-md hover:bg-gray-100 transition-colors">
                        <Heart className="h-5 w-5 mr-3 text-gray-600" />
                        <span>Health Records</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="w-full md:w-2/3 lg:w-3/4">
              <h1 className="text-2xl font-bold mb-6">My Health Profile</h1>
              
              <Tabs defaultValue="overview">
                <TabsList className="mb-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="appointments">Appointments</TabsTrigger>
                  <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
                  <TabsTrigger value="todos">Health Tasks</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Upcoming Appointments</CardTitle>
                        <CardDescription>Your scheduled appointments</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-start border-l-4 border-healthcare-500 pl-3 py-1">
                            <div className="flex-1">
                              <p className="font-medium">Dr. Michael Chen</p>
                              <p className="text-sm text-gray-600">Cardiology Checkup</p>
                              <p className="text-xs text-gray-500 mt-1 flex items-center">
                                <Calendar size={12} className="mr-1" />
                                Tomorrow, 1:15 PM
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Recent Prescriptions</CardTitle>
                        <CardDescription>Your analyzed prescriptions</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-start">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                              <FileText className="h-4 w-4 text-blue-600" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">Upper Respiratory Infection</p>
                              <p className="text-sm text-gray-600">2 medications • Analyzed April 5</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle>Health Tasks</CardTitle>
                      <CardDescription>Your personalized health to-do list</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        <li className="flex items-center py-2 border-b">
                          <div className="mr-3">
                            <div className="h-5 w-5 rounded-full border-2 border-healthcare-500 flex items-center justify-center">
                              <div className="h-2.5 w-2.5 rounded-full bg-healthcare-500"></div>
                            </div>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800">Take Amoxicillin 500mg</p>
                            <p className="text-xs text-gray-500">3 times daily</p>
                          </div>
                        </li>
                        <li className="flex items-center py-2 border-b">
                          <div className="mr-3">
                            <div className="h-5 w-5 rounded-full border-2 border-healthcare-500 flex items-center justify-center">
                              <div className="h-2.5 w-2.5 rounded-full bg-healthcare-500"></div>
                            </div>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800">Schedule follow-up appointment</p>
                            <p className="text-xs text-gray-500">By April 12</p>
                          </div>
                        </li>
                        <li className="flex items-center py-2">
                          <div className="mr-3">
                            <div className="h-5 w-5 rounded-full border-2 border-gray-300 flex items-center justify-center"></div>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800">Complete 15 minutes of deep breathing exercises</p>
                            <p className="text-xs text-gray-500">Daily</p>
                          </div>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="appointments">
                  <Card>
                    <CardHeader>
                      <CardTitle>Your Appointments</CardTitle>
                      <CardDescription>Manage your scheduled appointments</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">You have 1 upcoming appointment</p>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="prescriptions">
                  <Card>
                    <CardHeader>
                      <CardTitle>Your Prescriptions</CardTitle>
                      <CardDescription>View your prescription history and analyses</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">You have 1 analyzed prescription</p>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="todos">
                  <Card>
                    <CardHeader>
                      <CardTitle>Health Tasks</CardTitle>
                      <CardDescription>Your personalized health to-do list</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">You have 3 active health tasks</p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
