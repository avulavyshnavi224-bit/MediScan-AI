
import React, { useState, useEffect } from "react";
import { FileText, Pill, ArrowRight, CheckCircle2, AlertTriangle, Shield, Info, Save, Activity, Heart, Apple, Ban, Clock, Microscope, Stethoscope, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  PrescriptionAnalysis as AnalysisType, 
  TodoItem, 
  WorkoutPlan as WorkoutPlanType, 
  generateTodoList, 
  generateWorkoutPlan,
  saveTodoListToPersonal,
  saveWorkoutToPlan,
  toggleTodo,
  deleteTodo
} from "@/services/aiService";
import { generateMedicationInfo } from "@/services/geminiService";
import TodoList from "../TodoList/TodoList";
import WorkoutPlanComponent from "../Workout/WorkoutPlan";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface PrescriptionAnalysisProps {
  analysis: AnalysisType;
  onReset: () => void;
}

interface MedicationDetail {
  name: string;
  sideEffects: string[];
  precautions: string[];
  interactions: string[];
  description: string;
}

const PrescriptionAnalysis: React.FC<PrescriptionAnalysisProps> = ({ analysis, onReset }) => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [todoItems, setTodoItems] = useState<TodoItem[] | null>(null);
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlanType | null>(null);
  const [isLoadingTodos, setIsLoadingTodos] = useState<boolean>(false);
  const [isLoadingWorkout, setIsLoadingWorkout] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [medicationDetails, setMedicationDetails] = useState<Record<string, MedicationDetail>>({});
  const [isLoadingMedInfo, setIsLoadingMedInfo] = useState<boolean>(false);
  
  useEffect(() => {
    if (analysis.medicationList.length > 0) {
      loadMedicationDetails();
      // Pre-load workout plan if condition is available
      if (analysis.condition) {
        loadWorkoutPlan();
      }
    }
  }, [analysis]);
  
  useEffect(() => {
    if (currentStep === 2 && !todoItems) {
      loadTodoList();
    }
    
    if (currentStep === 3 && !workoutPlan) {
      loadWorkoutPlan();
    }
  }, [currentStep]);
  
  const loadMedicationDetails = async () => {
    setIsLoadingMedInfo(true);
    try {
      const details: Record<string, MedicationDetail> = {};
      
      // Load details for each medication in parallel
      const promises = analysis.medicationList.map(async (med) => {
        const info = await generateMedicationInfo(med.name);
        details[med.name] = {
          name: med.name,
          ...info
        };
      });
      
      await Promise.all(promises);
      setMedicationDetails(details);
    } catch (error) {
      console.error("Error loading medication details:", error);
    } finally {
      setIsLoadingMedInfo(false);
    }
  };
  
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
  
  const handleSaveTodoList = () => {
    if (todoItems) {
      saveTodoListToPersonal(todoItems);
      toast({
        title: "Todo List Saved",
        description: "The todo list has been added to your Personal Tasks.",
      });
    }
  };
  
  const handleSaveWorkout = () => {
    if (workoutPlan) {
      saveWorkoutToPlan(workoutPlan);
      toast({
        title: "Workout Plan Saved",
        description: "The workout plan has been added to your Custom Plans.",
      });
    }
  };

  const handleToggleTodo = (id: string) => {
    if (todoItems) {
      const updated = todoItems.map(item => 
        item.id === id ? { ...item, completed: !item.completed } : item
      );
      setTodoItems(updated);
    }
  };

  const handleDeleteTodo = (id: string) => {
    if (todoItems) {
      const updated = todoItems.filter(item => item.id !== id);
      setTodoItems(updated);
    }
  };
  
  return (
    <div className="healthcare-card glass-card border-purple-200 backdrop-blur-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-purple-900">Prescription Analysis</h2>
        <Button variant="outline" onClick={onReset}>Analyze Another</Button>
      </div>
      
      <div className="mb-6">
        <div className="flex justify-center mb-6">
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-healthcare-500 text-purple-900' : 'bg-purple-200 text-purple-600'}`}>
              1
            </div>
            <div className={`w-16 h-1 ${currentStep >= 2 ? 'bg-healthcare-500' : 'bg-purple-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-healthcare-500 text-purple-900' : 'bg-purple-200 text-purple-600'}`}>
              2
            </div>
            <div className={`w-16 h-1 ${currentStep >= 3 ? 'bg-healthcare-500' : 'bg-purple-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-healthcare-500 text-purple-900' : 'bg-purple-200 text-purple-600'}`}>
              3
            </div>
          </div>
        </div>
      </div>
      
      {currentStep === 1 && (
        <div>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="disease">Disease Analysis</TabsTrigger>
              <TabsTrigger value="details">Medications</TabsTrigger>
              <TabsTrigger value="diet">Diet Plan</TabsTrigger>
              <TabsTrigger value="workouts">Workouts</TabsTrigger>
              <TabsTrigger value="interactions">Precautions</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <div className="space-y-6">
                <div className="bg-purple-100/60 p-4 rounded-lg">
                  <h3 className="font-medium text-healthcare-500 mb-2">Condition</h3>
                  <p className="text-purple-900">{analysis.condition}</p>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3 text-purple-900">Medications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {analysis.medicationList.map((med, index) => (
                      <div key={index} className="flex items-start p-4 bg-purple-100/60 border border-purple-200 rounded-lg hover:bg-primary/5 transition-colors">
                        <div className="mr-3">
                          <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                            <Pill className="h-5 w-5 text-blue-500" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium text-purple-900">{med.name}</h4>
                          <p className="text-sm text-purple-700">
                            {med.dosage} • {med.frequency} • {med.duration}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3 text-purple-900">Full Medical Report</h3>
                  <div className="space-y-6">
                    {/* Disease Analysis Section */}
                    <Card className="bg-purple-100/80 border-purple-200 glass-card">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-purple-900 text-lg flex items-center gap-2">
                          <Microscope className="h-5 w-5 text-healthcare-500" />
                          Cause Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-purple-800 leading-relaxed text-sm">
                          {analysis.cause || "Detailed cause analysis is being generated."}
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-purple-100/80 border-blue-500/20 glass-card">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-purple-900 text-lg flex items-center gap-2">
                          <Stethoscope className="h-5 w-5 text-blue-500" />
                          Treatment & Cure Path
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-purple-800 leading-relaxed text-sm">
                          {analysis.cure || "Information about recovery path is being generated."}
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-purple-100/80 border-green-500/20 glass-card">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-purple-900 text-lg flex items-center gap-2">
                          <Shield className="h-5 w-5 text-green-500" />
                          Prevention Strategies
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {analysis.prevention?.map((item, idx) => (
                            <li key={idx} className="flex items-start text-sm text-purple-800">
                              <CheckCircle2 className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                              {item}
                            </li>
                          )) || <li className="text-purple-700 italic">No specific prevention tips identified.</li>}
                        </ul>
                      </CardContent>
                    </Card>

                    {/* Diet Plan Preview */}
                    {analysis.dietPlan && (
                      <Card className="bg-healthcare-500/5 border-healthcare-500/10 glass-card">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-purple-900 text-lg flex items-center gap-2">
                            <Apple className="h-5 w-5 text-healthcare-400" />
                            Recommended Diet Plan
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-green-500 font-medium mb-1 flex items-center gap-1">
                                <CheckCircle2 className="h-3 w-3" /> Foods to Eat
                              </h4>
                              <ul className="text-purple-700 space-y-1">
                                {analysis.dietPlan.foodToEat.slice(0, 3).map((f, i) => (
                                  <li key={i}>• {f}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-red-500 font-medium mb-1 flex items-center gap-1">
                                <Ban className="h-3 w-3" /> Foods to Avoid
                              </h4>
                              <ul className="text-purple-700 space-y-1">
                                {analysis.dietPlan.foodToAvoid.slice(0, 3).map((f, i) => (
                                  <li key={i}>• {f}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="pt-2 border-t border-white/5">
                            <p className="text-purple-700 italic">
                              <Clock className="inline h-3 w-3 mr-1" />
                              {analysis.dietPlan.recommendedMealSchedule}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-3 text-purple-900">General Recommendations</h3>
                  <div className="bg-purple-100/60 rounded-lg p-4 border border-purple-200">
                    <ul className="space-y-3">
                      {analysis.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle2 className="h-5 w-5 text-healthcare-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-purple-800">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="disease">
              <div className="staggered-animation space-y-6">
                <Card className="glass-card animate-fade-in">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-purple-900 flex items-center gap-2">
                      <Microscope className="h-5 w-5 text-healthcare-500" />
                      Cause of the Disease
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-purple-800 leading-relaxed">{analysis.cause || "Analysis of the cause is being processed."}</p>
                  </CardContent>
                </Card>

                <Card className="glass-card animate-fade-in" style={{ animationDelay: '100ms' }}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-purple-900 flex items-center gap-2">
                      <Stethoscope className="h-5 w-5 text-blue-500" />
                      Treatment & Cure
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-purple-800 leading-relaxed">{analysis.cure || "Information about treatment and cure is being generated."}</p>
                  </CardContent>
                </Card>

                <Card className="glass-card animate-fade-in" style={{ animationDelay: '200ms' }}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-purple-900 flex items-center gap-2">
                      <Shield className="h-5 w-5 text-green-500" />
                      Prevention Strategies
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {analysis.prevention ? (
                        analysis.prevention.map((item, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-purple-800">{item}</span>
                          </li>
                        ))
                      ) : (
                        <li className="text-purple-800">Prevention tips are being generated.</li>
                      )}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="diet">
              <div className="staggered-animation space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="bg-green-500/10 border-green-500/20 glass-card animate-fade-in">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-green-500 flex items-center gap-2">
                        <Apple className="h-5 w-5" />
                        Foods to Eat
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {analysis.dietPlan?.foodToEat.map((food, index) => (
                          <li key={index} className="text-purple-800 flex items-start gap-2">
                            <span className="text-green-500 font-bold">•</span>
                            {food}
                          </li>
                        )) || <li className="text-purple-800">Loading recommendations...</li>}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-red-500/10 border-red-500/20 glass-card animate-fade-in" style={{ animationDelay: '100ms' }}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-red-500 flex items-center gap-2">
                        <Ban className="h-5 w-5" />
                        Foods to Avoid
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {analysis.dietPlan?.foodToAvoid.map((food, index) => (
                          <li key={index} className="text-purple-800 flex items-start gap-2">
                            <span className="text-red-500 font-bold">•</span>
                            {food}
                          </li>
                        )) || <li className="text-purple-800">Loading recommendations...</li>}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-blue-500/10 border-blue-500/20 glass-card animate-fade-in" style={{ animationDelay: '200ms' }}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-blue-500 flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Recommended Meal Schedule
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-purple-800 italic leading-relaxed">
                      {analysis.dietPlan?.recommendedMealSchedule || "Calculating optimal meal timing..."}
                    </p>
                  </CardContent>
                </Card>
                
                <div className="p-4 bg-purple-100/60 rounded-lg border border-purple-200 shadow-inner animate-pulse">
                  <p className="text-sm text-healthcare-400 flex items-center gap-2">
                    <Info className="h-4 w-4" />
                    <span><strong>Pro Tip:</strong> Diet reminders have been automatically added to your To-Do list.</span>
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="workouts">
              {isLoadingWorkout ? (
                <div className="py-8 flex justify-center">
                  <div className="text-center">
                    <LoadingSpinner size="md" color="text-healthcare-500" />
                    <p className="mt-4 text-purple-800">Generating suitable workouts...</p>
                  </div>
                </div>
              ) : workoutPlan ? (
                <div className="space-y-6">
                  <div className="bg-purple-100/60 p-4 rounded-lg border border-purple-200">
                    <h3 className="text-healthcare-500 font-medium mb-1 flex items-center gap-2">
                       <Dumbbell className="h-5 w-5" />
                       Suitable Workouts for {analysis.condition}
                    </h3>
                    <p className="text-purple-700 text-sm">Based on your condition, our AI has designed a gentle recovery-focused movement plan.</p>
                  </div>
                  <WorkoutPlanComponent plan={workoutPlan} onSave={handleSaveWorkout} />
                </div>
              ) : (
                <div className="text-center py-10 bg-purple-100/60 rounded-lg">
                  <p className="text-purple-700">No specific workout plan recommended for this condition yet.</p>
                  <Button className="mt-4" onClick={loadWorkoutPlan}>Try Generating Again</Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="details">
              {isLoadingMedInfo ? (
                <div className="py-8 flex justify-center">
                  <div className="text-center">
                    <LoadingSpinner size="md" color="text-healthcare-500" />
                    <p className="mt-4 text-purple-800">Loading medication details...</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {analysis.medicationList.map((med, index) => {
                    const details = medicationDetails[med.name] || {
                      name: med.name,
                      description: "Detailed information is being fetched.",
                      sideEffects: ["Information not available yet"],
                      precautions: ["Consult your healthcare provider"],
                      interactions: []
                    };
                    
                    return (
                      <Card key={index} className="bg-purple-100/60 border border-purple-200">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-purple-900 flex items-center gap-2">
                            <Pill className="h-5 w-5 text-blue-500" />
                            {med.name} ({med.dosage})
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium text-purple-700 mb-1">Description</h4>
                            <p className="text-purple-800">{details.description}</p>
                          </div>
                          
                          <div>
                            <h4 className="text-sm font-medium text-purple-700 mb-1">
                              <span className="flex items-center gap-1">
                                <AlertTriangle className="h-4 w-4 text-amber-500" />
                                Side Effects
                              </span>
                            </h4>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {details.sideEffects.map((effect, i) => (
                                <li key={i} className="text-purple-800 text-sm flex items-start">
                                  <span className="mr-2">•</span>
                                  {effect}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h4 className="text-sm font-medium text-purple-700 mb-1">
                              <span className="flex items-center gap-1">
                                <Info className="h-4 w-4 text-blue-500" />
                                Dosage Information
                              </span>
                            </h4>
                            <p className="text-purple-800">
                              {med.dosage} to be taken {med.frequency} for {med.duration}.
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="interactions">
              {isLoadingMedInfo ? (
                <div className="py-8 flex justify-center">
                  <div className="text-center">
                    <LoadingSpinner size="md" color="text-healthcare-500" />
                    <p className="mt-4 text-purple-800">Loading medication precautions...</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {analysis.medicationList.map((med, index) => {
                    const details = medicationDetails[med.name] || {
                      name: med.name,
                      description: "Detailed information is being fetched.",
                      sideEffects: [],
                      precautions: ["Consult your healthcare provider"],
                      interactions: []
                    };
                    
                    return (
                      <Card key={index} className="bg-purple-100/60 border border-purple-200">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-purple-900 flex items-center gap-2">
                            <Shield className="h-5 w-5 text-healthcare-500" />
                            {med.name} Precautions
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium text-purple-700 mb-1">Precautions</h4>
                            <ul className="space-y-2">
                              {details.precautions.map((precaution, i) => (
                                <li key={i} className="text-purple-800 flex items-start">
                                  <Shield className="h-4 w-4 text-healthcare-500 mr-2 mt-0.5 flex-shrink-0" />
                                  {precaution}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          {details.interactions.length > 0 && (
                            <div>
                              <h4 className="text-sm font-medium text-purple-700 mb-1">
                                <span className="flex items-center gap-1">
                                  <AlertTriangle className="h-4 w-4 text-red-500" />
                                  Drug Interactions
                                </span>
                              </h4>
                              <ul className="space-y-2">
                                {details.interactions.map((interaction, i) => (
                                  <li key={i} className="text-purple-800 flex items-start">
                                    <AlertTriangle className="h-4 w-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                                    {interaction}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>
          </Tabs>
          
          <div className="mt-8">
            <Button 
              className="healthcare-button-primary w-full md:w-auto bg-gradient-to-r from-blue-600 to-primary hover:opacity-90"
              onClick={() => setCurrentStep(2)}
            >
              Generate To-Do List <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
      
      {currentStep === 2 && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-purple-900">Your Health To-Do List</h3>
            
            {todoItems && todoItems.length > 0 && (
              <Button 
                className="flex items-center text-sm gap-1 bg-gradient-to-r from-green-600 to-green-700 hover:opacity-90"
                onClick={handleSaveTodoList}
              >
                <Save className="h-4 w-4" />
                Save to Personal Tasks
              </Button>
            )}
          </div>
          
          {isLoadingTodos ? (
            <div className="py-8 flex justify-center">
              <div className="text-center">
                <LoadingSpinner size="md" color="text-healthcare-500" />
                <p className="mt-4 text-purple-800">Generating your personalized to-do list...</p>
              </div>
            </div>
          ) : (
            <>
              {todoItems && (
                <TodoList 
                  items={todoItems} 
                  onToggleTodo={handleToggleTodo} 
                  onDeleteTodo={handleDeleteTodo} 
                  onSaveAll={handleSaveTodoList}
                />
              )}
              
              <div className="mt-8 flex space-x-4">
                <Button 
                  variant="outline"
                  onClick={() => setCurrentStep(1)}
                >
                  Back to Analysis
                </Button>
                <Button 
                  className="healthcare-button-primary bg-gradient-to-r from-blue-600 to-primary hover:opacity-90"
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
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-purple-900">Recommended Workout Plan</h3>
            
            {workoutPlan && (
              <Button 
                className="flex items-center text-sm gap-1 bg-gradient-to-r from-green-600 to-green-700 hover:opacity-90"
                onClick={handleSaveWorkout}
              >
                <Save className="h-4 w-4" />
                Save to My Workouts
              </Button>
            )}
          </div>
          
          {isLoadingWorkout ? (
            <div className="py-8 flex justify-center">
              <div className="text-center">
                <LoadingSpinner size="md" color="text-healthcare-500" />
                <p className="mt-4 text-purple-800">Generating workout recommendations...</p>
              </div>
            </div>
          ) : (
            <>
              {workoutPlan ? (
                <WorkoutPlanComponent 
                  plan={workoutPlan} 
                  onSave={handleSaveWorkout}
                  onShare={() => {}}
                />
              ) : (
                <div className="py-8 text-center bg-purple-100/60 rounded-lg border border-purple-200">
                  <FileText className="h-12 w-12 text-purple-700 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-purple-900 mb-2">No Workout Plan Available</h4>
                  <p className="text-purple-700 max-w-md mx-auto">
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
                  className="healthcare-button-primary bg-gradient-to-r from-blue-600 to-primary hover:opacity-90"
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
