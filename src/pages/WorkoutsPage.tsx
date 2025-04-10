
import React, { useState, useEffect } from "react";
import { Container } from "@/components/ui/container";
import WorkoutPlan from "@/components/Workout/WorkoutPlan";
import { useToast } from "@/hooks/use-toast";
import { WorkoutPlan as WorkoutPlanType, getSavedWorkouts } from "@/services/aiService";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus, Dumbbell, Brain } from "lucide-react";

const WorkoutsPage: React.FC = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("ai");
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customWorkout, setCustomWorkout] = useState<Partial<WorkoutPlanType>>({
    title: "",
    description: "",
    condition: "",
    goal: "",
    duration: "",
    frequency: "",
    exercises: [],
    recommendations: "",
    precautions: []
  });
  const [customExercise, setCustomExercise] = useState({
    name: "",
    sets: 0,
    reps: 0,
    description: ""
  });
  const [customPrecaution, setCustomPrecaution] = useState("");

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

  // Custom workout plan
  const [customWorkouts, setCustomWorkouts] = useState<WorkoutPlanType[]>([]);

  useEffect(() => {
    // Check for saved workouts from prescription analysis
    const savedWorkouts = getSavedWorkouts();
    if (savedWorkouts.length > 0) {
      setCustomWorkouts(prev => [...savedWorkouts, ...prev]);
      setActiveTab("custom");
      toast({
        title: "Saved Workouts Loaded",
        description: `${savedWorkouts.length} workout plan(s) loaded from prescription analysis.`,
      });
    }
  }, []);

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

  const handleAddExercise = () => {
    if (customExercise.name && customExercise.sets > 0 && customExercise.reps > 0) {
      setCustomWorkout({
        ...customWorkout,
        exercises: [...(customWorkout.exercises || []), customExercise]
      });
      setCustomExercise({
        name: "",
        sets: 0,
        reps: 0,
        description: ""
      });
    }
  };

  const handleAddPrecaution = () => {
    if (customPrecaution) {
      setCustomWorkout({
        ...customWorkout,
        precautions: [...(customWorkout.precautions || []), customPrecaution]
      });
      setCustomPrecaution("");
    }
  };

  const handleCreateCustomWorkout = () => {
    const newWorkout: WorkoutPlanType = {
      ...customWorkout as WorkoutPlanType,
      precautions: customWorkout.precautions || []
    };
    
    setCustomWorkouts([...customWorkouts, newWorkout]);
    setCustomWorkout({
      title: "",
      description: "",
      condition: "",
      goal: "",
      duration: "",
      frequency: "",
      exercises: [],
      recommendations: "",
      precautions: []
    });
    setShowCustomForm(false);
    
    toast({
      title: "Custom Workout Created",
      description: "Your custom workout plan has been created successfully.",
    });
  };

  return (
    <Container>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6 text-gradient">Workout Plans</h1>
        
        <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="ai" className="flex items-center">
              <Brain className="mr-2 h-4 w-4" />
              AI Generated Plans
            </TabsTrigger>
            <TabsTrigger value="custom" className="flex items-center">
              <Dumbbell className="mr-2 h-4 w-4" />
              Custom Plans
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="ai">
            <WorkoutPlan
              plan={sampleWorkoutPlan}
              onSave={handleSaveWorkout}
              onShare={handleShareWorkout}
            />
          </TabsContent>
          
          <TabsContent value="custom">
            <div className="mb-6">
              <Button 
                onClick={() => setShowCustomForm(!showCustomForm)}
                className="flex items-center"
              >
                <Plus className="mr-2 h-4 w-4" />
                {showCustomForm ? "Cancel" : "Create Custom Workout"}
              </Button>
            </div>
            
            {showCustomForm ? (
              <Card>
                <CardHeader>
                  <CardTitle>Create Custom Workout Plan</CardTitle>
                  <CardDescription>Design your own personalized workout routine</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Title</label>
                        <input
                          type="text"
                          className="w-full p-2 border rounded-md bg-background"
                          value={customWorkout.title}
                          onChange={(e) => setCustomWorkout({...customWorkout, title: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Condition</label>
                        <input
                          type="text"
                          className="w-full p-2 border rounded-md bg-background"
                          value={customWorkout.condition}
                          onChange={(e) => setCustomWorkout({...customWorkout, condition: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">Description</label>
                      <textarea
                        className="w-full p-2 border rounded-md bg-background"
                        rows={2}
                        value={customWorkout.description}
                        onChange={(e) => setCustomWorkout({...customWorkout, description: e.target.value})}
                      ></textarea>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Goal</label>
                        <input
                          type="text"
                          className="w-full p-2 border rounded-md bg-background"
                          value={customWorkout.goal}
                          onChange={(e) => setCustomWorkout({...customWorkout, goal: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Duration</label>
                        <input
                          type="text"
                          className="w-full p-2 border rounded-md bg-background"
                          value={customWorkout.duration}
                          onChange={(e) => setCustomWorkout({...customWorkout, duration: e.target.value})}
                          placeholder="e.g., 8 weeks"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">Frequency</label>
                      <input
                        type="text"
                        className="w-full p-2 border rounded-md bg-background"
                        value={customWorkout.frequency}
                        onChange={(e) => setCustomWorkout({...customWorkout, frequency: e.target.value})}
                        placeholder="e.g., 3-4 times per week"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">Exercises</label>
                      <div className="space-y-2 mb-2">
                        {customWorkout.exercises?.map((exercise, index) => (
                          <div key={index} className="p-2 border rounded-md">
                            <div className="flex justify-between">
                              <span className="font-medium">{exercise.name}</span>
                              <span>{exercise.sets} sets x {exercise.reps} reps</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{exercise.description}</p>
                          </div>
                        ))}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                        <input
                          type="text"
                          className="p-2 border rounded-md bg-background md:col-span-1"
                          placeholder="Exercise name"
                          value={customExercise.name}
                          onChange={(e) => setCustomExercise({...customExercise, name: e.target.value})}
                        />
                        <input
                          type="number"
                          className="p-2 border rounded-md bg-background"
                          placeholder="Sets"
                          value={customExercise.sets || ""}
                          onChange={(e) => setCustomExercise({...customExercise, sets: parseInt(e.target.value) || 0})}
                        />
                        <input
                          type="number"
                          className="p-2 border rounded-md bg-background"
                          placeholder="Reps"
                          value={customExercise.reps || ""}
                          onChange={(e) => setCustomExercise({...customExercise, reps: parseInt(e.target.value) || 0})}
                        />
                        <Button onClick={handleAddExercise}>Add</Button>
                      </div>
                      <input
                        type="text"
                        className="w-full p-2 border rounded-md bg-background mt-2"
                        placeholder="Exercise description"
                        value={customExercise.description}
                        onChange={(e) => setCustomExercise({...customExercise, description: e.target.value})}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">Recommendations</label>
                      <textarea
                        className="w-full p-2 border rounded-md bg-background"
                        rows={2}
                        value={customWorkout.recommendations}
                        onChange={(e) => setCustomWorkout({...customWorkout, recommendations: e.target.value})}
                      ></textarea>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">Precautions</label>
                      <div className="space-y-2 mb-2">
                        {customWorkout.precautions?.map((precaution, index) => (
                          <div key={index} className="p-2 border rounded-md flex justify-between">
                            <span>{precaution}</span>
                            <button 
                              className="text-red-500"
                              onClick={() => setCustomWorkout({
                                ...customWorkout, 
                                precautions: customWorkout.precautions?.filter((_, i) => i !== index)
                              })}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18"></path><path d="M6 6l12 12"></path></svg>
                            </button>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          className="flex-1 p-2 border rounded-md bg-background"
                          placeholder="Add precaution"
                          value={customPrecaution}
                          onChange={(e) => setCustomPrecaution(e.target.value)}
                        />
                        <Button onClick={handleAddPrecaution}>Add</Button>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <Button 
                        className="w-full" 
                        onClick={handleCreateCustomWorkout}
                        disabled={!customWorkout.title || !customWorkout.exercises?.length}
                      >
                        Create Workout Plan
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div>
                {customWorkouts.length === 0 ? (
                  <div className="text-center py-12 border border-dashed rounded-lg">
                    <Dumbbell className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Custom Workouts</h3>
                    <p className="text-muted-foreground mb-4">Create your own custom workout plan</p>
                    <Button onClick={() => setShowCustomForm(true)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Create Workout
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {customWorkouts.map((workout, index) => (
                      <WorkoutPlan
                        key={index}
                        plan={workout}
                        onSave={handleSaveWorkout}
                        onShare={handleShareWorkout}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Container>
  );
};

export default WorkoutsPage;
