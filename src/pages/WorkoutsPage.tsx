
import React from "react";
import { Container } from "@/components/ui/container";
import WorkoutPlan from "@/components/Workout/WorkoutPlan";
import { useToast } from "@/hooks/use-toast";

// Define the correct WorkoutPlan interface based on the component's requirements
interface WorkoutPlan {
  title: string;
  description: string;
  condition: string;
  goal: string;
  duration: string;
  frequency: string;
  exercises: {
    name: string;
    duration: string;
    frequency: string;
    description: string;
  }[];
  recommendations: string;
  precautions: string;
}

const WorkoutsPage: React.FC = () => {
  const { toast } = useToast();

  // Sample workout plan with all required properties
  const sampleWorkoutPlan: WorkoutPlan = {
    title: "Cardiovascular Health Improvement Plan",
    description: "A specialized workout routine designed to improve heart health and circulation.",
    condition: "Mild cardiovascular issues",
    goal: "Improve heart health and endurance",
    duration: "8 weeks",
    frequency: "3-4 times per week",
    exercises: [
      {
        name: "Brisk Walking",
        duration: "30 minutes",
        frequency: "Daily",
        description: "Maintain a pace that elevates heart rate slightly but still allows conversation."
      },
      {
        name: "Swimming",
        duration: "20 minutes",
        frequency: "Twice a week",
        description: "Low-impact exercise excellent for cardiovascular health."
      },
      {
        name: "Cycling",
        duration: "25 minutes",
        frequency: "Three times a week",
        description: "Stationary or outdoor cycling at moderate intensity."
      }
    ],
    recommendations: "Stay hydrated throughout workouts. Gradually increase intensity as your fitness improves.",
    precautions: "Stop immediately if you experience chest pain, severe shortness of breath, or dizziness."
  };

  const handleSaveWorkout = (workout: WorkoutPlan) => {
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
