
import React from "react";
import Layout from "@/components/Layout/Layout";
import TodoList from "@/components/TodoList/TodoList";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Info } from "lucide-react";

const mockTodos = [
  { id: "1", title: "Take morning medication", completed: false, priority: "high" },
  { id: "2", title: "Schedule follow-up appointment", completed: true, priority: "medium" },
  { id: "3", title: "Drink 8 glasses of water", completed: false, priority: "medium" },
  { id: "4", title: "30 minutes light exercise", completed: false, priority: "high" },
  { id: "5", title: "Check blood pressure levels", completed: false, priority: "high" },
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
