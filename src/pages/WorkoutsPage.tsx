
import React from "react";
import Layout from "@/components/Layout/Layout";
import WorkoutPlan from "@/components/Workout/WorkoutPlan";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Info } from "lucide-react";

const mockWorkoutPlan = {
  title: "Recovery Exercise Plan",
  description: "Gentle exercises to help with your recovery process.",
  exercises: [
    {
      name: "Gentle Walking",
      duration: "20 minutes",
      frequency: "Daily",
      description: "Walk at a comfortable pace. Avoid overexertion.",
    },
    {
      name: "Standing Arm Circles",
      duration: "5 minutes",
      frequency: "Twice daily",
      description: "Move arms in small circles, then larger ones. 10 circles in each direction.",
    },
    {
      name: "Seated Leg Raises",
      duration: "5 minutes",
      frequency: "Daily",
      description: "Sit on a chair and raise one leg at a time. Hold for 5 seconds.",
    },
    {
      name: "Deep Breathing",
      duration: "10 minutes",
      frequency: "Three times daily",
      description: "Practice deep breathing to increase oxygen flow.",
    },
  ],
  recommendations: "Start slowly and gradually increase duration as you get stronger. Stop if you feel pain."
};

const WorkoutsPage: React.FC = () => {
  return (
    <Layout>
      <div className="healthcare-container">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold text-gradient">Your Workout Plan</h1>
            <HoverCard>
              <HoverCardTrigger>
                <Info size={18} className="text-muted-foreground cursor-help" />
              </HoverCardTrigger>
              <HoverCardContent className="glass-card text-white">
                <p>Personalized exercise recommendations based on your health profile.</p>
              </HoverCardContent>
            </HoverCard>
          </div>
          <p className="text-muted-foreground mt-1">Customized exercise routines for your health needs</p>
        </div>
        
        <div className="glass-card rounded-lg p-6 animate-scale-in">
          <WorkoutPlan plan={mockWorkoutPlan} />
        </div>
      </div>
    </Layout>
  );
};

export default WorkoutsPage;
