
import React from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface TodoFiltersProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const TodoFilters: React.FC<TodoFiltersProps> = ({
  activeFilter,
  setActiveFilter,
  searchQuery,
  setSearchQuery
}) => {
  return (
    <div className="mb-6 space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search todos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-purple-100/60 border-purple-200"
        />
      </div>
      
      <TabsList className="grid grid-cols-4 w-full">
        <TabsTrigger 
          value="all" 
          onClick={() => setActiveFilter("all")}
          className={activeFilter === "all" ? "data-[state=active]:bg-primary" : ""}
        >
          All
        </TabsTrigger>
        <TabsTrigger 
          value="medication" 
          onClick={() => setActiveFilter("medication")}
          className={activeFilter === "medication" ? "data-[state=active]:bg-primary" : ""}
        >
          Medication
        </TabsTrigger>
        <TabsTrigger 
          value="appointment" 
          onClick={() => setActiveFilter("appointment")}
          className={activeFilter === "appointment" ? "data-[state=active]:bg-primary" : ""}
        >
          Appointments
        </TabsTrigger>
        <TabsTrigger 
          value="lifestyle" 
          onClick={() => setActiveFilter("lifestyle")}
          className={activeFilter === "lifestyle" ? "data-[state=active]:bg-primary" : ""}
        >
          Lifestyle
        </TabsTrigger>
      </TabsList>
    </div>
  );
};

export default TodoFilters;
