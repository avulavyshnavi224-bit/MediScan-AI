
import React, { useState } from "react";
import { Calendar, CheckCircle2, Clock, Pill, User, Plus, Brain } from "lucide-react";
import { TodoItem } from "@/services/aiService";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface TodoListProps {
  items?: TodoItem[];
  onAddTodo?: (title: string, description: string) => void;
  onToggleTodo?: (id: string) => void;
  onDeleteTodo?: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ 
  items: initialItems = [], 
  onAddTodo,
  onToggleTodo,
  onDeleteTodo
}) => {
  const [items, setItems] = useState<TodoItem[]>(initialItems);
  const [newTodoText, setNewTodoText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<'medication' | 'appointment' | 'lifestyle' | 'test'>('lifestyle');
  const [activeTab, setActiveTab] = useState("ai");
  
  const handleToggleComplete = (id: string) => {
    setItems(prevItems => 
      prevItems.map(item => 
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
    
    if (onToggleTodo) {
      onToggleTodo(id);
    }
  };

  const handleAddCustomTodo = () => {
    if (!newTodoText.trim()) return;
    
    const newTodo: TodoItem = {
      id: `custom-${Date.now()}`,
      task: newTodoText,
      category: selectedCategory,
      completed: false,
      isCustom: true
    };
    
    setItems([newTodo, ...items]);
    setNewTodoText("");
    
    if (onAddTodo) {
      onAddTodo(newTodoText, selectedCategory);
    }
  };
  
  // Group items by source (AI generated or custom)
  const aiGeneratedItems = items.filter(item => !item.isCustom);
  const customItems = items.filter(item => item.isCustom);
  
  // Group items by category for the active tab
  const activeItems = activeTab === "ai" ? aiGeneratedItems : customItems;
  
  const groupedItems = {
    medication: activeItems.filter(item => item.category === 'medication'),
    appointment: activeItems.filter(item => item.category === 'appointment'),
    lifestyle: activeItems.filter(item => item.category === 'lifestyle'),
    test: activeItems.filter(item => item.category === 'test')
  };
  
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'medication':
        return <Pill className="h-4 w-4 text-blue-500" />;
      case 'appointment':
        return <Calendar className="h-4 w-4 text-healthcare-500" />;
      case 'lifestyle':
        return <User className="h-4 w-4 text-purple-500" />;
      case 'test':
        return <Clock className="h-4 w-4 text-amber-500" />;
      default:
        return <CheckCircle2 className="h-4 w-4 text-gray-500" />;
    }
  };
  
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'medication':
        return 'bg-blue-50 text-blue-800';
      case 'appointment':
        return 'bg-healthcare-50 text-healthcare-800';
      case 'lifestyle':
        return 'bg-purple-50 text-purple-800';
      case 'test':
        return 'bg-amber-50 text-amber-800';
      default:
        return 'bg-gray-50 text-gray-800';
    }
  };
  
  // Calculate completion percentage for active items
  const completedCount = activeItems.filter(item => item.completed).length;
  const completionPercentage = activeItems.length > 0 ? Math.round((completedCount / activeItems.length) * 100) : 0;
  
  return (
    <div className="border rounded-lg overflow-hidden">
      <Tabs defaultValue="ai" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="p-4 border-b bg-gray-50">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="ai" className="flex items-center">
              <Brain className="mr-2 h-4 w-4" />
              AI Generated
            </TabsTrigger>
            <TabsTrigger value="custom" className="flex items-center">
              <Plus className="mr-2 h-4 w-4" />
              Custom
            </TabsTrigger>
          </TabsList>
          
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-medium">Progress</h3>
            <span className="text-sm font-medium">{completionPercentage}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div 
              className="bg-healthcare-500 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
        </div>
      
        <TabsContent value="custom" className="p-4 border-b">
          <div className="flex space-x-2">
            <select 
              className="bg-gray-50 border border-gray-300 rounded-md px-3 py-2 text-sm"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
            >
              <option value="medication">Medication</option>
              <option value="appointment">Appointment</option>
              <option value="lifestyle">Lifestyle</option>
              <option value="test">Test</option>
            </select>
            <Input
              placeholder="Add a new todo..."
              value={newTodoText}
              onChange={(e) => setNewTodoText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddCustomTodo()}
              className="flex-1"
            />
            <Button onClick={handleAddCustomTodo}>
              <Plus className="h-4 w-4" />
              Add
            </Button>
          </div>
        </TabsContent>
      
        <div className="divide-y">
          {Object.entries(groupedItems).map(([category, categoryItems]) => 
            categoryItems.length > 0 && (
              <div key={category} className="py-2">
                <div className="px-4 py-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getCategoryColor(category)}`}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </span>
                </div>
                <ul className="divide-y">
                  {categoryItems.map(item => (
                    <li key={item.id} className="flex items-center px-4 py-3 hover:bg-gray-50 transition-colors">
                      <Checkbox 
                        checked={item.completed}
                        onCheckedChange={() => handleToggleComplete(item.id)}
                        className="mr-3"
                      />
                      <div className="flex-1">
                        <p className={`${item.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                          {item.task}
                        </p>
                        {item.dueDate && (
                          <p className="text-xs text-gray-500 flex items-center mt-1">
                            <Calendar size={12} className="mr-1" />
                            Due: {new Date(item.dueDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      <div className="ml-2 flex items-center">
                        {getCategoryIcon(item.category)}
                        {onDeleteTodo && (
                          <button 
                            onClick={() => {
                              setItems(items.filter(i => i.id !== item.id));
                              onDeleteTodo(item.id);
                            }}
                            className="ml-3 text-gray-400 hover:text-red-500"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}
        </div>
      </Tabs>
    </div>
  );
};

export default TodoList;
