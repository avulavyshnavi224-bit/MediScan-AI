import React, { useState, useEffect } from "react";
import { FileText, Pill, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PrescriptionAnalysis as AnalysisType, TodoItem, WorkoutPlan as WorkoutPlanType, generateTodoList, generateWorkoutPlan } from "@/services/aiService";
import TodoList from "../TodoList/TodoList";
import WorkoutPlanComponent from "../Workout/WorkoutPlan";
import LoadingSpinner from "@/components/UI/LoadingSpinner";

interface PrescriptionAnalysisProps {
  analysis: AnalysisType;
  onReset: () => void;
}

const PrescriptionAnalysis: React.FC<PrescriptionAnalysisProps> = ({ analysis, onReset }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [todoItems, setTodoItems] = useState<TodoItem[] | null>(null);
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlanType | null>(null);
  const [isLoadingTodos, setIsLoadingTodos] = useState<boolean>(false);
  const [isLoadingWorkout, setIsLoadingWorkout] = useState<boolean>(false);
  
  useEffect(() => {
    if (currentStep === 2 && !todoItems) {
      loadTodoList();
    }
    
    if (currentStep === 3 && !workoutPlan) {
      loadWorkoutPlan();
    }
  }, [currentStep]);
  
  const loadTodoList = async () => {
    setIsLoadingTodos(true);
    try {
      const todos = await generateTodoList(analysis);
      setTodoItems(todos);
    } catch (error) {
      console.error("Error generating todo list:", error);
    } finally {
      setIsLoadingTodos(false);
    }
  };
  
  const loadWorkoutPlan = async () => {
    setIsLoadingWorkout(true);
    try {
      const plan = await generateWorkoutPlan(analysis.condition);
      setWorkoutPlan(plan);
    } catch (error) {
      console.error("Error generating workout plan:", error);
    } finally {
      setIsLoadingWorkout(false);
    }
  };
  
  return (
    <div className="healthcare-card">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Prescription Analysis</h2>
        <Button variant="outline" onClick={onReset}>Analyze Another</Button>
      </div>
      
      <div className="mb-6">
        <div className="flex justify-center mb-6">
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-healthcare-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
              1
            </div>
            <div className={`w-16 h-1 ${currentStep >= 2 ? 'bg-healthcare-500' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-healthcare-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
              2
            </div>
            <div className={`w-16 h-1 ${currentStep >= 3 ? 'bg-healthcare-500' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-healthcare-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
              3
            </div>
          </div>
        </div>
      </div>
      
      {currentStep === 1 && (
        <div>
          <div className="bg-healthcare-50 p-4 rounded-lg mb-6">
            <h3 className="font-medium text-healthcare-800 mb-2">Condition</h3>
            <p className="text-healthcare-700">{analysis.condition}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="font-medium mb-3">Medications</h3>
            <div className="space-y-3">
              {analysis.medicationList.map((med, index) => (
                <div key={index} className="flex items-start p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="mr-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Pill className="h-4 w-4 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{med.name}</h4>
                    <p className="text-sm text-gray-600">
                      {med.dosage} • {med.frequency} • {med.duration}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="font-medium mb-3">Summary</h3>
            <p className="text-gray-700">{analysis.summary}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="font-medium mb-3">Recommendations</h3>
            <ul className="space-y-2">
              {analysis.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-healthcare-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mt-8">
            <Button 
              className="healthcare-button-primary w-full md:w-auto"
              onClick={() => setCurrentStep(2)}
            >
              Generate To-Do List <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
      
      {currentStep === 2 && (
        <div>
          <h3 className="font-medium mb-4">Your Health To-Do List</h3>
          
          {isLoadingTodos ? (
            <div className="py-8 flex justify-center">
              <div className="text-center">
                <LoadingSpinner size="md" color="text-healthcare-500" />
                <p className="mt-4 text-gray-600">Generating your personalized to-do list...</p>
              </div>
            </div>
          ) : (
            <>
              {todoItems && <TodoList items={todoItems} />}
              
              <div className="mt-8 flex space-x-4">
                <Button 
                  variant="outline"
                  onClick={() => setCurrentStep(1)}
                >
                  Back to Analysis
                </Button>
                <Button 
                  className="healthcare-button-primary"
                  onClick={() => setCurrentStep(3)}
                >
                  Get Workout Recommendations <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </div>
      )}
      
      {currentStep === 3 && (
        <div>
          <h3 className="font-medium mb-4">Recommended Workout Plan</h3>
          
          {isLoadingWorkout ? (
            <div className="py-8 flex justify-center">
              <div className="text-center">
                <LoadingSpinner size="md" color="text-healthcare-500" />
                <p className="mt-4 text-gray-600">Generating workout recommendations...</p>
              </div>
            </div>
          ) : (
            <>
              {workoutPlan ? (
                <WorkoutPlanComponent plan={workoutPlan} />
              ) : (
                <div className="py-8 text-center bg-gray-50 rounded-lg">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-700 mb-2">No Workout Plan Available</h4>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Based on your current condition, we don't recommend specific exercises at this time.
                    Focus on following your medication schedule and rest as needed.
                  </p>
                </div>
              )}
              
              <div className="mt-8 flex space-x-4">
                <Button 
                  variant="outline"
                  onClick={() => setCurrentStep(2)}
                >
                  Back to To-Do List
                </Button>
                <Button 
                  className="healthcare-button-primary"
                  onClick={onReset}
                >
                  Analyze Another Prescription
                </Button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default PrescriptionAnalysis;
