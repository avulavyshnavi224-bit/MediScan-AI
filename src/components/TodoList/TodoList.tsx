
import React, { useState } from "react";
import { Calendar, CheckCircle2, Clock, Pill, User } from "lucide-react";
import { TodoItem } from "@/services/aiService";
import { Checkbox } from "@/components/ui/checkbox";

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
  
  // Group items by category
  const groupedItems = {
    medication: items.filter(item => item.category === 'medication'),
    appointment: items.filter(item => item.category === 'appointment'),
    lifestyle: items.filter(item => item.category === 'lifestyle'),
    test: items.filter(item => item.category === 'test')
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
  
  // Calculate completion percentage
  const completedCount = items.filter(item => item.completed).length;
  const completionPercentage = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;
  
  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="p-4 border-b bg-gray-50">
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
                    <div className="ml-2">
                      {getCategoryIcon(item.category)}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default TodoList;
