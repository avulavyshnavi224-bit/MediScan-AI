
// AI service for prescription analysis using Supabase
import { supabase } from "@/integrations/supabase/client";
import { analyzePrescription as analyzePrescriptionWithGemini } from "./geminiService";

export interface PrescriptionAnalysis {
  medicationList: { name: string; dosage: string; frequency: string; duration: string }[];
  condition: string;
  summary: string;
  recommendations: string[];
  needsWorkout: boolean;
  prevention?: string[];
  cure?: string;
  cause?: string;
  dietPlan?: {
    foodToEat: string[];
    foodToAvoid: string[];
    recommendedMealSchedule: string;
  };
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
  console.log("Analyzing prescription with Groq:", prescriptionImage.name);
  
  try {
    // Get the current user
    const { data: { user } } = await supabase.auth.getUser();
    const userId = user?.id;
    
    // Use Gemini to analyze the prescription (since Groq's vision model is decommissioned)
    const analysis = await analyzePrescriptionWithGemini(prescriptionImage);
    
    // Save the result to Supabase (replicating edge function logic)
    if (userId && analysis) {
      const { data: prescriptionData, error: prescriptionError } = await supabase
        .from('prescriptions')
        .insert({
          user_id: userId,
          medication_name: analysis.medicationList[0]?.name || 'Unknown',
          dosage: analysis.medicationList[0]?.dosage || 'Unknown',
          frequency: analysis.medicationList[0]?.frequency || 'Unknown',
          duration: analysis.medicationList[0]?.duration || 'Unknown',
          condition: analysis.condition,
          summary: analysis.summary,
          recommendations: analysis.recommendations,
        })
        .select()
        .single();

      if (!prescriptionError && prescriptionData) {
        await supabase
          .from('prescription_analyses')
          .insert({
            prescription_id: prescriptionData.id,
            analysis_data: analysis as any,
          });
      }
    }
    
    return analysis;
  } catch (error) {
    console.error("Error analyzing prescription:", error);
    
    // Fallback to mock response if there's an error
    await delay(2000);
    
    return {
      medicationList: [
        { name: "API Error Occurred", dosage: "N/A", frequency: "N/A", duration: "N/A" },
        { name: String(error), dosage: "N/A", frequency: "N/A", duration: "N/A" }
      ],
      condition: "API Error: " + (error instanceof Error ? error.message : String(error)),
      summary: "The application encountered an error while trying to reach the Gemini API. Please make sure VITE_GEMINI_API_KEY is properly set in your .env file.",
      recommendations: [
        "Complete the full course of antibiotics even if symptoms improve",
        "Stay hydrated and get plenty of rest",
        "Monitor for fever or worsening symptoms",
        "Follow up with doctor if not improved in 5 days"
      ],
      needsWorkout: false,
      prevention: [
        "Wash hands frequently with soap and water",
        "Avoid close contact with people who are sick",
        "Practice good respiratory hygiene (cover mouth/nose when coughing)",
        "Maintain a healthy immune system through proper nutrition"
      ],
      cure: "Treatment involves a course of antibiotics to eliminate the bacterial infection, along with rest and hydration to support the body's recovery.",
      cause: "Typically caused by bacteria like Streptococcus pneumoniae or Haemophilus influenzae, often entering the body through air droplets or physical contact.",
      dietPlan: {
        foodToEat: [
          "Warm soups and broths",
          "Fruits rich in Vitamin C (citrus, berries)",
          "Leafy green vegetables",
          "Herbal teas with honey and ginger",
          "Plain yogurt (probiotics)"
        ],
        foodToAvoid: [
          "Deep-fried and oily foods",
          "Cold drinks and ice cream",
          "Highly processed sugary foods",
          "Excessive caffeine",
          "Dairy (if it increases mucus production)"
        ],
        recommendedMealSchedule: "Small, frequent meals are better than three large ones. Have a light breakfast at 8 AM, a nutritious lunch at 1 PM, and a light dinner by 7 PM. Stay hydrated between meals."
      }
    };
  }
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
  
  // Add diet reminders
  if (analysis.dietPlan) {
    todos.push({
      id: 'diet-1',
      task: `Follow recommended meal schedule: ${analysis.dietPlan.recommendedMealSchedule}`,
      category: 'lifestyle',
      completed: false
    });
    
    analysis.dietPlan.foodToEat.slice(0, 2).forEach((food, index) => {
      todos.push({
        id: `diet-eat-${index}`,
        task: `Include ${food} in your meals`,
        category: 'lifestyle',
        completed: false
      });
    });
  }
  
  return todos;
};

export const generateWorkoutPlan = async (condition: string): Promise<WorkoutPlan | null> => {
  // Simulate processing time
  await delay(1500);
  
  const lowerCondition = condition.toLowerCase();
  
  // Mock workout plan for specific conditions
  if (lowerCondition.includes("respiratory") || lowerCondition.includes("infection") || lowerCondition.includes("flu") || lowerCondition.includes("fever")) {
    return {
      title: "Respiratory Recovery Plan",
      description: "Gentle exercises to improve lung capacity and maintain mobility during recovery.",
      condition: condition,
      goal: "Maintain gentle physical activity while allowing the body to focus on fighting infection.",
      duration: "2 weeks",
      frequency: "Daily (if no fever present)",
      exercises: [
        {
          name: "Deep Diaphragmatic Breathing",
          sets: 3,
          reps: 10,
          description: "Focus on expanding the abdomen while inhaling, then slow, controlled exhalation."
        },
        {
          name: "Gentle Seated Stretching",
          sets: 2,
          reps: 1,
          description: "Side stretches and torso twists while sitting to keep core and back flexible."
        },
        {
          name: "Walking (Low Intensity)",
          sets: 1,
          reps: 15,
          description: "15 minutes of very slow walking in a well-ventilated space."
        }
      ],
      recommendations: "Only exercise if your temperature is normal. Stop immediately if you feel short of breath.",
      precautions: [
        "No high-intensity workouts",
        "Avoid cold environments",
        "Stay hydrated throughout",
        "Discontinue if dizziness occurs"
      ]
    };
  } else if (lowerCondition.includes("stomach") || lowerCondition.includes("digestive") || lowerCondition.includes("gastritis")) {
    return {
      title: "Digestive Support Movement",
      description: "Light movements to aid digestion and reduce abdominal discomfort.",
      condition: condition,
      goal: "Promote gut motility and reduce stress-induced digestive issues.",
      duration: "1 week",
      frequency: "Twice daily",
      exercises: [
        {
          name: "Knees-to-Chest Stretch",
          sets: 2,
          reps: 1,
          description: "Lie on your back and gently pull knees toward chest to help relieve gas and pressure."
        },
        {
          name: "Gentle Cat-Cow Stretch",
          sets: 2,
          reps: 10,
          description: "Flow between Cat and Cow poses to massage the digestive organs."
        },
        {
          name: "Mindful Walking",
          sets: 1,
          reps: 10,
          description: "10-minute slow walk after meals."
        }
      ],
      recommendations: "Wait at least 30-60 minutes after eating before starting any exercises.",
      precautions: [
        "Avoid intense core exercises (crunches, planks)",
        "No jumping or high-impact movements",
        "Avoid inverted poses"
      ]
    };
  } else if (lowerCondition.includes("fever")) {
     return null; // No workout recommended for fever
  }
  
  // Default general recovery plan if condition is unknown but patient is generally healthy
  return {
    title: "General Mobility Plan",
    description: "Light movements to maintain muscle tone and flexibility.",
    condition: condition,
    goal: "Maintain basic fitness while monitoring symptoms.",
    duration: "10 days",
    frequency: "3 times per week",
    exercises: [
      {
        name: "Morning Stretching",
        sets: 1,
        reps: 1,
        description: "5-minute full body stretch upon waking."
      },
      {
        name: "Brisk Walking",
        sets: 1,
        reps: 20,
        description: "20-minute brisk walk."
      }
    ],
    recommendations: "Listen to your body and adjust intensity as needed.",
    precautions: ["Stay hydrated", "Monitor fatigue levels"]
  };
};

// Storage utility functions to save todos and workouts to localStorage for persistence
export const saveTodoToList = async (todo: TodoItem): Promise<void> => {
  const todos = await getSavedTodos();
  const exists = todos.find(t => t.id === todo.id);
  
  if (exists) {
    const updated = todos.map(t => t.id === todo.id ? todo : t);
    localStorage.setItem('aicare_todos', JSON.stringify(updated));
  } else {
    localStorage.setItem('aicare_todos', JSON.stringify([todo, ...todos]));
  }
};

export const saveTodoListToPersonal = async (todos: TodoItem[]): Promise<void> => {
  const existing = await getSavedTodos();
  const newTasks = todos.filter(t => !existing.some(e => e.id === t.id));
  localStorage.setItem('aicare_todos', JSON.stringify([...newTasks, ...existing]));
};

export const saveWorkoutToPlan = async (workout: WorkoutPlan): Promise<void> => {
  const workouts = await getSavedWorkouts();
  localStorage.setItem('aicare_workouts', JSON.stringify([workout, ...workouts]));
};

export const getSavedTodos = async (): Promise<TodoItem[]> => {
  const data = localStorage.getItem('aicare_todos');
  return data ? JSON.parse(data) : [];
};

export const deleteTodo = async (id: string): Promise<void> => {
  const todos = await getSavedTodos();
  const updated = todos.filter(t => t.id !== id);
  localStorage.setItem('aicare_todos', JSON.stringify(updated));
};

export const toggleTodo = async (id: string): Promise<void> => {
  const todos = await getSavedTodos();
  const updated = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  localStorage.setItem('aicare_todos', JSON.stringify(updated));
};

export const getSavedWorkouts = async (): Promise<WorkoutPlan[]> => {
  const data = localStorage.getItem('aicare_workouts');
  return data ? JSON.parse(data) : [];
};

// Helper function to get all user prescriptions
export const getUserPrescriptions = async (): Promise<any[]> => {
  try {
    const { data, error } = await supabase
      .from('prescriptions')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) {
      console.error("Error fetching prescriptions:", error);
      return [];
    }
    
    return data || [];
  } catch (error) {
    console.error("Error in getUserPrescriptions:", error);
    return [];
  }
};
