
import React from "react";
import { Container } from "@/components/ui/container";
import TodoList from "@/components/TodoList/TodoList";
import { useToast } from "@/hooks/use-toast";

// Define the correct TodoItem interface based on what TodoList expects
interface TodoItem {
  id: string;
  title: string;
  task: string;
  completed: boolean;
  priority: string;
  category: string;
}

const TodosPage: React.FC = () => {
  const { toast } = useToast();

  // Sample data with all required properties
  const todos: TodoItem[] = [
    {
      id: "1",
      title: "Medical Checkup",
      task: "Schedule annual physical exam",
      completed: false,
      priority: "high",
      category: "health"
    },
    {
      id: "2",
      title: "Take Medication",
      task: "Take daily medication after breakfast",
      completed: true,
      priority: "high",
      category: "health"
    },
    {
      id: "3",
      title: "Fitness Goals",
      task: "Plan weekly workout schedule",
      completed: false,
      priority: "medium",
      category: "fitness"
    },
    {
      id: "4",
      title: "Diet Plan",
      task: "Create healthy meal plan for the week",
      completed: false,
      priority: "medium",
      category: "nutrition"
    }
  ];

  const handleAddTodo = (newTodo: Omit<TodoItem, "id">) => {
    toast({
      title: "Todo Added",
      description: `New todo "${newTodo.title}" has been added.`,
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
        <TodoList
          todos={todos}
          onAddTodo={handleAddTodo}
          onToggleTodo={handleToggleTodo}
          onDeleteTodo={handleDeleteTodo}
        />
      </div>
    </Container>
  );
};

export default TodosPage;
