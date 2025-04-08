
import React from "react";
import { Container } from "@/components/ui/container";
import TodoList from "@/components/TodoList/TodoList";
import { useToast } from "@/hooks/use-toast";
import { TodoItem } from "@/services/aiService";

const TodosPage: React.FC = () => {
  const { toast } = useToast();
  
  // Sample todo items
  const sampleTodos: TodoItem[] = [
    {
      id: "1",
      task: "Take Amoxicillin 500mg 3 times daily",
      category: "medication",
      completed: false
    },
    {
      id: "2",
      task: "Schedule follow-up appointment in 7 days",
      category: "appointment",
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      completed: false
    },
    {
      id: "3",
      task: "Drink at least 8 glasses of water daily",
      category: "lifestyle",
      completed: false
    }
  ];

  const handleAddTodo = (title: string, description: string) => {
    toast({
      title: "Todo Added",
      description: `New todo "${title}" has been added.`,
    });
  };

  const handleToggleTodo = (id: string) => {
    toast({
      title: "Todo Updated",
      description: "Todo status has been updated.",
    });
  };

  const handleDeleteTodo = (id: string) => {
    toast({
      title: "Todo Deleted",
      description: "Todo has been removed from your list.",
    });
  };

  return (
    <Container>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6 text-gradient">Todo List</h1>
        <p className="text-muted-foreground mb-6">
          Manage your healthcare tasks and reminders. You can create custom todo items or view AI-generated recommendations.
        </p>
        <TodoList
          items={sampleTodos}
          onAddTodo={handleAddTodo}
          onToggleTodo={handleToggleTodo}
          onDeleteTodo={handleDeleteTodo}
        />
      </div>
    </Container>
  );
};

export default TodosPage;
