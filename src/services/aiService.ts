
// Mock AI service for prescription analysis
// In a real application, this would connect to a backend service or API

export interface PrescriptionAnalysis {
  medicationList: { name: string; dosage: string; frequency: string; duration: string }[];
  condition: string;
  summary: string;
  recommendations: string[];
  needsWorkout: boolean;
}

export interface TodoItem {
  id: string;
  task: string;
  category: 'medication' | 'appointment' | 'lifestyle' | 'test';
  dueDate?: Date;
  completed: boolean;
  isCustom?: boolean;
}

export interface WorkoutPlan {
  title: string;
  description: string;
  condition: string;
  goal: string;
  duration: string;
  frequency: string;
  exercises: {
    name: string;
    sets: number;
    reps: number;
    description: string;
  }[];
  recommendations: string;
  precautions: string[];
}

// Simulated delay to mimic API call
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const analyzePrescription = async (prescriptionImage: File): Promise<PrescriptionAnalysis> => {
  console.log("Analyzing prescription:", prescriptionImage.name);
  
  // Simulate processing time
  await delay(2000);
  
  // Mock response - in a real app, this would come from an AI service
  return {
    medicationList: [
      { name: "Amoxicillin", dosage: "500mg", frequency: "3 times daily", duration: "7 days" },
      { name: "Ibuprofen", dosage: "400mg", frequency: "as needed", duration: "5 days" }
    ],
    condition: "Upper respiratory tract infection",
    summary: "The prescription indicates a bacterial upper respiratory infection requiring antibiotics and pain management.",
    recommendations: [
      "Complete the full course of antibiotics even if symptoms improve",
      "Stay hydrated and get plenty of rest",
      "Monitor for fever or worsening symptoms",
      "Follow up with doctor if not improved in 5 days"
    ],
    needsWorkout: false
  };
};

export const generateTodoList = async (analysis: PrescriptionAnalysis): Promise<TodoItem[]> => {
  // Simulate processing time
  await delay(1000);
  
  // Generate todo items based on prescription analysis
  const todos: TodoItem[] = [];
  
  // Add medication reminders
  analysis.medicationList.forEach((med, index) => {
    todos.push({
      id: `med-${index}`,
      task: `Take ${med.name} ${med.dosage} ${med.frequency}`,
      category: 'medication',
      completed: false
    });
  });
  
  // Add follow-up appointment
  todos.push({
    id: 'appointment-1',
    task: 'Schedule follow-up appointment in 7 days',
    category: 'appointment',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    completed: false
  });
  
  // Add lifestyle recommendations
  todos.push({
    id: 'lifestyle-1',
    task: 'Drink at least 8 glasses of water daily',
    category: 'lifestyle',
    completed: false
  });
  
  todos.push({
    id: 'lifestyle-2',
    task: 'Get at least 8 hours of sleep each night',
    category: 'lifestyle',
    completed: false
  });
  
  return todos;
};

export const generateWorkoutPlan = async (condition: string): Promise<WorkoutPlan | null> => {
  // Simulate processing time
  await delay(1500);
  
  // Mock workout plan for specific conditions
  if (condition.toLowerCase().includes("respiratory")) {
    return {
      title: "Upper Respiratory Tract Infection Workout Plan",
      description: "Gentle respiratory strengthening and recovery",
      condition: "Upper respiratory tract infection",
      goal: "Gentle respiratory strengthening and recovery",
      duration: "2 weeks",
      frequency: "3-4 times per week",
      exercises: [
        {
          name: "Deep Breathing",
          sets: 3,
          reps: 10,
          description: "Sit comfortably, inhale deeply through nose for 4 counts, hold for 2, exhale slowly for 6 counts"
        },
        {
          name: "Gentle Walking",
          sets: 1,
          reps: 1,
          description: "10-15 minutes of gentle walking outdoors (weather permitting) or indoors"
        },
        {
          name: "Shoulder Rolls",
          sets: 2,
          reps: 10,
          description: "Roll shoulders forward and backward to release tension"
        }
      ],
      recommendations: "Follow all instructions carefully",
      precautions: [
        "Stop if you feel dizzy or short of breath",
        "Avoid exercise during active fever",
        "Gradually increase intensity as you recover"
      ]
    };
  }
  
  // Return null if no specific workout plan is available for the condition
  return null;
};

// Storage utility functions to save todos and workouts

// In-memory storage (in a real app, this would use localStorage or a database)
let savedTodos: TodoItem[] = [];
let savedWorkouts: WorkoutPlan[] = [];

export const saveTodoToList = (todo: TodoItem): void => {
  // In a real app with database, this would make an API call
  savedTodos = [...savedTodos, { ...todo, id: `saved-${Date.now()}` }];
  console.log("Todo saved:", todo);
};

export const saveTodoListToPersonal = (todos: TodoItem[]): void => {
  // In a real app with database, this would make an API call
  savedTodos = [...savedTodos, ...todos.map(todo => ({ ...todo, id: `saved-${Date.now()}-${todo.id}` }))];
  console.log("Todos saved to personal list:", todos.length);
};

export const saveWorkoutToPlan = (workout: WorkoutPlan): void => {
  // In a real app with database, this would make an API call
  savedWorkouts = [...savedWorkouts, workout];
  console.log("Workout saved:", workout.title);
};

export const getSavedTodos = (): TodoItem[] => {
  // In a real app with database, this would fetch from the database
  return savedTodos;
};

export const getSavedWorkouts = (): WorkoutPlan[] => {
  // In a real app with database, this would fetch from the database
  return savedWorkouts;
};
