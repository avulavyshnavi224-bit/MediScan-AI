
import React from "react";
import Layout from "@/components/Layout/Layout";
import TodoList from "@/components/TodoList/TodoList";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Info } from "lucide-react";
import { TodoItem } from "@/services/aiService";

const mockTodos: TodoItem[] = [
  { id: "1", task: "Take morning medication", category: "medication", completed: false },
  { id: "2", task: "Schedule follow-up appointment", category: "appointment", completed: true },
  { id: "3", task: "Drink 8 glasses of water", category: "lifestyle", completed: false },
  { id: "4", task: "30 minutes light exercise", category: "lifestyle", completed: false },
  { id: "5", task: "Check blood pressure levels", category: "test", completed: false },
];

const TodosPage: React.FC = () => {
  return (
    <Layout>
      <div className="healthcare-container">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold text-gradient">Your Todo List</h1>
            <HoverCard>
              <HoverCardTrigger>
                <Info size={18} className="text-muted-foreground cursor-help" />
              </HoverCardTrigger>
              <HoverCardContent className="glass-card text-white">
                <p>Your personalized health tasks based on your prescriptions and condition.</p>
              </HoverCardContent>
            </HoverCard>
          </div>
          <p className="text-muted-foreground mt-1">Track your daily health tasks and appointments</p>
        </div>
        
        <div className="glass-card rounded-lg p-6 animate-scale-in">
          <TodoList items={mockTodos} />
        </div>
      </div>
    </Layout>
  );
};

export default TodosPage;
