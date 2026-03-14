
import React, { useState } from "react";
import { TodoItem as TodoItemType } from "@/services/aiService";
import TodoItem from "./TodoItem";
import TodoFilters from "./TodoFilters";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface TodoListProps {
  items: TodoItemType[];
  onAddTodo?: (title: string, category: string) => void;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  isCustomList?: boolean;
  onSaveAll?: () => void;
}

const TodoList: React.FC<TodoListProps> = ({
  items,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
  isCustomList = false,
  onSaveAll
}) => {
  const [newTodoText, setNewTodoText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("lifestyle");
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const handleAddTodo = () => {
    if (!newTodoText.trim() || !onAddTodo) return;
    
    onAddTodo(newTodoText, selectedCategory);
    setNewTodoText("");
  };

  const filteredItems = items.filter(item => {
    const matchesFilter = activeFilter === "all" || item.category === activeFilter;
    const matchesSearch = item.task.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const completedCount = items.filter(item => item.completed).length;
  const progressPercentage = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4 text-white">
        <div>
          <h3 className="text-xl font-semibold mb-1">Progress</h3>
          <p className="text-sm text-gray-400">{completedCount} of {items.length} tasks completed</p>
        </div>
        <div className="text-right">
          <span className="text-lg font-bold">{progressPercentage}%</span>
        </div>
      </div>

      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-primary transition-all duration-500"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      <Tabs value={activeFilter} onValueChange={setActiveFilter}>
        <TodoFilters 
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <TabsContent value={activeFilter} className="mt-4">
          {isCustomList && (
            <div className="flex gap-2 mb-6">
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="w-[160px] bg-purple-100/60 border-purple-200">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="medication">Medication</SelectItem>
                  <SelectItem value="appointment">Appointment</SelectItem>
                  <SelectItem value="lifestyle">Lifestyle</SelectItem>
                  <SelectItem value="test">Test</SelectItem>
                </SelectContent>
              </Select>
              
              <Input
                placeholder="Add a new todo..."
                value={newTodoText}
                onChange={(e) => setNewTodoText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
                className="flex-1 bg-purple-100/60 border-purple-200"
                id="todo-input"
              />
              
              <Button onClick={handleAddTodo} className="bg-gradient-to-r from-blue-600 to-primary hover:opacity-90">
                <Plus className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
          )}

          {onSaveAll && (
            <div className="mb-4">
              <Button onClick={onSaveAll} className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:opacity-90">
                Save All Tasks to Personal List
              </Button>
            </div>
          )}

          <div className="space-y-1">
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <TodoItem
                  key={item.id}
                  item={item}
                  onToggle={onToggleTodo}
                  onDelete={onDeleteTodo}
                />
              ))
            ) : (
              <div className="text-center p-8 border border-dashed rounded-lg border-white/10">
                <p className="text-gray-400">No tasks found. {searchQuery ? "Try a different search term." : isCustomList ? "Add some tasks above!" : "Tasks will appear here."}</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TodoList;
