
import React from "react";
import { Container } from "@/components/ui/container";
import TodoList from "@/components/TodoList/TodoList";
import { useToast } from "@/hooks/use-toast";

const TodosPage: React.FC = () => {
  const { toast } = useToast();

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
        <TodoList
          onAddTodo={handleAddTodo}
          onToggleTodo={handleToggleTodo}
          onDeleteTodo={handleDeleteTodo}
        />
      </div>
    </Container>
  );
};

export default TodosPage;
