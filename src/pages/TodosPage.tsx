
import React, { useState, useEffect } from "react";
import { Container } from "@/components/ui/container";
import TodoList from "@/components/TodoList/TodoList";
import { useToast } from "@/hooks/use-toast";
import { TodoItem, generateTodoList } from "@/services/aiService";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TodosPage: React.FC = () => {
  const { toast } = useToast();
  const [aiTodos, setAiTodos] = useState<TodoItem[]>([]);
  const [customTodos, setCustomTodos] = useState<TodoItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Sample todo items for AI generated section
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

  // Initialize with sample data
  useEffect(() => {
    setAiTodos(sampleTodos);
    
    // Mock custom todos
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
      // Mock AI generation - in a real app this would call an API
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
      
      await new Promise(resolve => setTimeout(resolve, 1500)); // Fake delay
      const generatedTodos = await generateTodoList(mockAnalysis);
      
      // Mark as AI generated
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
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6 text-gradient">Todo List</h1>
        <p className="text-muted-foreground mb-6">
          Manage your healthcare tasks and reminders. You can create custom todo items or view AI-generated recommendations.
        </p>
        
        <Tabs defaultValue="custom" className="mb-6">
          <TabsList>
            <TabsTrigger value="custom">Custom Tasks</TabsTrigger>
            <TabsTrigger value="ai">AI Generated</TabsTrigger>
          </TabsList>
          
          <TabsContent value="custom" className="mt-6">
            <TodoList
              items={customTodos}
              onAddTodo={handleAddTodo}
              onToggleTodo={(id) => handleToggleTodo(id, true)}
              onDeleteTodo={(id) => handleDeleteTodo(id, true)}
              isCustomList={true}
            />
          </TabsContent>
          
          <TabsContent value="ai" className="mt-6">
            <div className="mb-4 flex justify-between items-center">
              <h2 className="text-xl font-semibold">AI-Generated Health Tasks</h2>
              <Button 
                onClick={handleGenerateAI} 
                disabled={isLoading}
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
    </Container>
  );
};

export default TodosPage;
