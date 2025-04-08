
import React from "react";
import { Container } from "@/components/ui/container";
import WorkoutPlan from "@/components/Workout/WorkoutPlan";
import { useToast } from "@/hooks/use-toast";
import { WorkoutPlan as WorkoutPlanType } from "@/services/aiService";

const WorkoutsPage: React.FC = () => {
  const { toast } = useToast();

  // Sample workout plan that matches the required interface
  const sampleWorkoutPlan: WorkoutPlanType = {
    title: "Cardiovascular Health Improvement Plan",
    description: "A specialized workout routine designed to improve heart health and circulation.",
    condition: "Mild cardiovascular issues",
    goal: "Improve heart health and endurance",
    duration: "8 weeks",
    frequency: "3-4 times per week",
    exercises: [
      {
        name: "Brisk Walking",
        sets: 1,
        reps: 1,
        description: "Maintain a pace that elevates heart rate slightly but still allows conversation."
      },
      {
        name: "Swimming",
        sets: 3,
        reps: 10,
        description: "Low-impact exercise excellent for cardiovascular health."
      },
      {
        name: "Cycling",
        sets: 3,
        reps: 15,
        description: "Stationary or outdoor cycling at moderate intensity."
      }
    ],
    recommendations: "Stay hydrated throughout workouts. Gradually increase intensity as your fitness improves.",
    precautions: [
      "Stop immediately if you experience chest pain, severe shortness of breath, or dizziness."
    ]
  };

  const handleSaveWorkout = (workout: WorkoutPlanType) => {
    toast({
      title: "Workout Saved",
      description: "Your workout plan has been saved successfully.",
    });
  };

  const handleShareWorkout = (workoutId: string) => {
    toast({
      title: "Workout Shared",
      description: "Workout plan has been shared with your healthcare provider.",
    });
  };

  return (
    <Container>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6 text-gradient">Workout Plans</h1>
        <WorkoutPlan
          plan={sampleWorkoutPlan}
          onSave={handleSaveWorkout}
          onShare={handleShareWorkout}
        />
      </div>
    </Container>
  );
};

export default WorkoutsPage;
