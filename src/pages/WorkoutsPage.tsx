
import React from "react";
import Layout from "@/components/Layout/Layout";
import WorkoutPlan from "@/components/Workout/WorkoutPlan";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Info } from "lucide-react";
import { WorkoutPlan as WorkoutPlanType } from "@/services/aiService";

const mockWorkoutPlan: WorkoutPlanType = {
  condition: "Recovery Exercise Plan",
  goal: "Gentle exercises to help with your recovery process",
  duration: "4 weeks",
  frequency: "Daily",
  exercises: [
    {
      name: "Gentle Walking",
      sets: 1,
      reps: 1,
      description: "Walk at a comfortable pace for 20 minutes. Avoid overexertion."
    },
    {
      name: "Standing Arm Circles",
      sets: 2,
      reps: 10,
      description: "Move arms in small circles, then larger ones. 10 circles in each direction."
    },
    {
      name: "Seated Leg Raises",
      sets: 3,
      reps: 8,
      description: "Sit on a chair and raise one leg at a time. Hold for 5 seconds."
    },
    {
      name: "Deep Breathing",
      sets: 3,
      reps: 5,
      description: "Practice deep breathing to increase oxygen flow. Inhale for 4 seconds, hold for 2, exhale for 6."
    },
  ],
  precautions: [
    "Start slowly and gradually increase duration as you get stronger.",
    "Stop if you feel pain.",
    "Stay hydrated during exercises.",
    "Consult with your doctor before starting any new exercise routine."
  ]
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
