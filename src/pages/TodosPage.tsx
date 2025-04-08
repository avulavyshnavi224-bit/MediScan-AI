
import React, { useState, useEffect } from "react";
import { Container } from "@/components/ui/container";
import TodoList from "@/components/TodoList/TodoList";
import { useToast } from "@/hooks/use-toast";
import { TodoItem, generateTodoList } from "@/services/aiService";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Brain, ListChecks } from "lucide-react";

const TodosPage: React.FC = () => {
  const { toast } = useToast();
  const [aiTodos, setAiTodos] = useState<TodoItem[]>([]);
  const [customTodos, setCustomTodos] = useState<TodoItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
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
  }, []);

  const handleAddTodo = (title: string, description: string) => {
    const newTodo: TodoItem = {
      id: `custom-${Date.now()}`,
      task: title,
      category: "lifestyle",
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
    if (isCustom) {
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
    if (isCustom) {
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
      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gradient">Todo List</h1>
            <p className="text-muted-foreground mt-2">
              Manage your healthcare tasks and reminders
            </p>
          </div>
        </div>
        
        <div className="glass-card rounded-xl overflow-hidden">
          <Tabs defaultValue="custom" className="w-full">
            <div className="p-4 border-b border-border/40 bg-black/20">
              <TabsList className="grid grid-cols-2 w-full">
                <TabsTrigger value="custom" className="flex items-center gap-2">
                  <ListChecks size={16} />
                  <span>Custom Tasks</span>
                </TabsTrigger>
                <TabsTrigger value="ai" className="flex items-center gap-2">
                  <Brain size={16} />
                  <span>AI Generated</span>
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="custom" className="p-6 animate-fade-in">
              <TodoList
                items={customTodos}
                onAddTodo={handleAddTodo}
                onToggleTodo={(id) => handleToggleTodo(id, true)}
                onDeleteTodo={(id) => handleDeleteTodo(id, true)}
                isCustomList={true}
              />
            </TabsContent>
            
            <TabsContent value="ai" className="p-6 animate-fade-in">
              <div className="mb-4 flex justify-between items-center">
                <h2 className="text-xl font-semibold">AI-Generated Health Tasks</h2>
                <Button 
                  onClick={handleGenerateAI} 
                  disabled={isLoading}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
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
          </Tabs>
        </div>
      </div>
    </Container>
  );
};

export default TodosPage;
