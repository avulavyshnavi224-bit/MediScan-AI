
import React, { useState, useEffect } from "react";
import { Container } from "@/components/ui/container";
import TodoList from "@/components/TodoList/TodoList";
import { useToast } from "@/hooks/use-toast";
import { TodoItem, generateTodoList, getSavedTodos } from "@/services/aiService";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Brain, ListChecks, Plus } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const TodosPage: React.FC = () => {
  const { toast } = useToast();
  const [aiTodos, setAiTodos] = useState<TodoItem[]>([]);
  const [customTodos, setCustomTodos] = useState<TodoItem[]>([]);
  const [savedTodos, setSavedTodos] = useState<TodoItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("custom");
  
  const sampleTodos: TodoItem[] = [
    {
      id: "1",
      task: "Take Amoxicillin 500mg 3 times daily",
      category: "medication",
      completed: false,
      isCustom: false
    },
    {
      id: "2",
      task: "Schedule follow-up appointment in 7 days",
      category: "appointment",
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      completed: false,
      isCustom: false
    },
    {
      id: "3",
      task: "Drink at least 8 glasses of water daily",
      category: "lifestyle",
      completed: false,
      isCustom: false
    }
  ];

  useEffect(() => {
    setAiTodos(sampleTodos);
    
    setCustomTodos([
      {
        id: "c1",
        task: "Buy groceries",
        category: "lifestyle",
        completed: false,
        isCustom: true
      },
      {
        id: "c2",
        task: "Call mom",
        category: "lifestyle",
        completed: true,
        isCustom: true
      }
    ]);
    
    // Check for saved todos from prescription analysis
    const savedItems = getSavedTodos();
    if (savedItems.length > 0) {
      setCustomTodos(prev => [...savedItems, ...prev]);
      toast({
        title: "Saved Todos Loaded",
        description: `${savedItems.length} todos loaded from prescription analysis.`,
      });
    }
  }, []);

  const handleAddTodo = (title: string, category: string) => {
    const newTodo: TodoItem = {
      id: `custom-${Date.now()}`,
      task: title,
      category: category as 'medication' | 'appointment' | 'lifestyle' | 'test',
      completed: false,
      isCustom: true
    };
    
    setCustomTodos(prev => [newTodo, ...prev]);
    
    toast({
      title: "Todo Added",
      description: `New todo "${title}" has been added.`,
    });
  };

  const handleToggleTodo = (id: string, isCustom: boolean = false) => {
    if (isCustom || activeTab === "custom") {
      setCustomTodos(prev => 
        prev.map(todo => 
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    } else {
      setAiTodos(prev => 
        prev.map(todo => 
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    }
    
    toast({
      title: "Todo Updated",
      description: "Todo status has been updated.",
    });
  };

  const handleDeleteTodo = (id: string, isCustom: boolean = false) => {
    if (isCustom || activeTab === "custom") {
      setCustomTodos(prev => prev.filter(todo => todo.id !== id));
    } else {
      setAiTodos(prev => prev.filter(todo => todo.id !== id));
    }
    
    toast({
      title: "Todo Deleted",
      description: "Todo has been removed from your list.",
    });
  };

  const handleGenerateAI = async () => {
    setIsLoading(true);
    
    try {
      const mockAnalysis = {
        medicationList: [
          { name: "Amoxicillin", dosage: "500mg", frequency: "3 times daily", duration: "7 days" },
          { name: "Ibuprofen", dosage: "400mg", frequency: "as needed", duration: "5 days" }
        ],
        condition: "Upper respiratory tract infection",
        summary: "The prescription indicates a bacterial upper respiratory infection.",
        recommendations: [
          "Complete the full course of antibiotics",
          "Stay hydrated and get plenty of rest"
        ],
        needsWorkout: false
      };
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      const generatedTodos = await generateTodoList(mockAnalysis);
      
      const aiGeneratedTodos = generatedTodos.map(todo => ({
        ...todo,
        isCustom: false
      }));
      
      setAiTodos(aiGeneratedTodos);
      
      toast({
        title: "AI Todos Generated",
        description: `Generated ${aiGeneratedTodos.length} new todos based on your health data.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate AI todos. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <div className="p-6 max-w-5xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-primary bg-clip-text text-transparent">
            Todo Management
          </h1>
          <p className="text-gray-400 mt-2">
            Organize your health tasks and personal reminders
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1">
            <Card className="glass-card border-white/10 backdrop-blur-sm h-full">
              <CardHeader>
                <CardTitle className="text-white">Quick Add</CardTitle>
                <CardDescription className="text-gray-400">Add a new task quickly</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-primary hover:opacity-90" onClick={() => {
                  setActiveTab("custom");
                  setTimeout(() => document.getElementById('todo-input')?.focus(), 100);
                }}>
                  <Plus className="mr-2 h-4 w-4" />
                  New Task
                </Button>
              </CardContent>
              <CardFooter className="flex flex-col items-start space-y-2 border-t border-white/10 pt-4">
                <p className="text-xs text-gray-400">Task Statistics</p>
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="text-center p-2 bg-black/20 rounded-lg">
                    <p className="text-lg font-bold text-white">{customTodos.length}</p>
                    <p className="text-xs text-gray-400">Personal</p>
                  </div>
                  <div className="text-center p-2 bg-black/20 rounded-lg">
                    <p className="text-lg font-bold text-white">{aiTodos.length}</p>
                    <p className="text-xs text-gray-400">Health</p>
                  </div>
                </div>
              </CardFooter>
            </Card>
          </div>
          
          <div className="md:col-span-3">
            <Card className="glass-card border-white/10 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid grid-cols-2 w-full">
                    <TabsTrigger value="custom" className="flex items-center gap-2">
                      <ListChecks size={16} />
                      <span>Personal Tasks</span>
                    </TabsTrigger>
                    <TabsTrigger value="ai" className="flex items-center gap-2">
                      <Brain size={16} />
                      <span>Health Tasks</span>
                    </TabsTrigger>
                  </TabsList>
                
                  <CardContent>
                    <TabsContent value="custom" className="animate-fade-in space-y-4 mt-4">
                      <TodoList
                        items={customTodos}
                        onAddTodo={handleAddTodo}
                        onToggleTodo={(id) => handleToggleTodo(id, true)}
                        onDeleteTodo={(id) => handleDeleteTodo(id, true)}
                        isCustomList={true}
                      />
                    </TabsContent>
                    
                    <TabsContent value="ai" className="animate-fade-in space-y-4 mt-4">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h2 className="text-lg font-semibold text-white">AI-Generated Health Tasks</h2>
                          <p className="text-sm text-gray-400">Based on your prescriptions and health data</p>
                        </div>
                        <Button 
                          onClick={handleGenerateAI} 
                          disabled={isLoading}
                          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90"
                        >
                          {isLoading ? "Generating..." : "Regenerate Tasks"}
                        </Button>
                      </div>
                      
                      <TodoList
                        items={aiTodos}
                        onToggleTodo={(id) => handleToggleTodo(id, false)}
                        onDeleteTodo={(id) => handleDeleteTodo(id, false)}
                        isCustomList={false}
                      />
                    </TabsContent>
                  </CardContent>
                </Tabs>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default TodosPage;
