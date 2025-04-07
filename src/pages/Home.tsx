
import React from "react";
import { Link } from "react-router-dom";
import { Calendar, FileText, Activity, Heart, List, Dumbbell, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout/Layout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Home: React.FC = () => {
  return (
    <Layout>
      <div className="healthcare-container py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gradient mb-2">Welcome to AICare</h1>
          <p className="text-muted-foreground">Your AI-powered healthcare assistant</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 staggered-animation">
          <Card className="glass-card hover:shadow-lg transition-all duration-300 hover:translate-y-[-5px]">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-2">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-gradient">Doctor Appointments</CardTitle>
              <CardDescription className="text-muted-foreground">Find and book appointments with specialists</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">
                Easily schedule appointments with qualified healthcare professionals in your area.
              </p>
            </CardContent>
            <CardFooter>
              <Link to="/appointments" className="w-full">
                <Button className="w-full flex items-center justify-between">
                  Book Appointment
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </CardFooter>
          </Card>
          
          <Card className="glass-card hover:shadow-lg transition-all duration-300 hover:translate-y-[-5px]">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-full bg-blue-900/20 flex items-center justify-center mb-2">
                <FileText className="h-6 w-6 text-blue-500" />
              </div>
              <CardTitle className="text-gradient">Prescription Analysis</CardTitle>
              <CardDescription className="text-muted-foreground">Upload and analyze your prescriptions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">
                Our AI analyzes your prescriptions and provides easy-to-understand summaries and recommendations.
              </p>
            </CardContent>
            <CardFooter>
              <Link to="/prescriptions" className="w-full">
                <Button variant="secondary" className="w-full flex items-center justify-between">
                  Analyze Prescription
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </CardFooter>
          </Card>
          
          <Card className="glass-card hover:shadow-lg transition-all duration-300 hover:translate-y-[-5px]">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-full bg-purple-900/20 flex items-center justify-center mb-2">
                <Activity className="h-6 w-6 text-purple-500" />
              </div>
              <CardTitle className="text-gradient">Health Insights</CardTitle>
              <CardDescription className="text-muted-foreground">Personalized health recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">
                Get personalized to-do lists and workout plans based on your health data and prescriptions.
              </p>
            </CardContent>
            <CardFooter>
              <div className="grid grid-cols-2 gap-2 w-full">
                <Link to="/todos" className="w-full">
                  <Button variant="outline" className="w-full flex items-center justify-center gap-1">
                    <List size={16} />
                    <span>To-dos</span>
                  </Button>
                </Link>
                <Link to="/workouts" className="w-full">
                  <Button variant="outline" className="w-full flex items-center justify-center gap-1">
                    <Dumbbell size={16} />
                    <span>Workouts</span>
                  </Button>
                </Link>
              </div>
            </CardFooter>
          </Card>
        </div>
        
        <div className="mt-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <h2 className="text-2xl font-bold text-gradient mb-6">How AICare Helps You</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center glass-card p-6 rounded-lg animate-scale-in">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Easy Appointment Booking</h3>
              <p className="text-muted-foreground">
                Find and book appointments with qualified healthcare professionals in your area.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center glass-card p-6 rounded-lg animate-scale-in" style={{ animationDelay: "0.1s" }}>
              <div className="w-16 h-16 rounded-full bg-blue-900/20 flex items-center justify-center mb-4">
                <FileText className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Smart Prescription Analysis</h3>
              <p className="text-muted-foreground">
                Our AI analyzes your prescriptions and provides clear summaries and actionable recommendations.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center glass-card p-6 rounded-lg animate-scale-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-16 h-16 rounded-full bg-purple-900/20 flex items-center justify-center mb-4">
                <Heart className="h-8 w-8 text-purple-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Personalized Health Plans</h3>
              <p className="text-muted-foreground">
                Get customized to-do lists and workout recommendations based on your health profile.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
