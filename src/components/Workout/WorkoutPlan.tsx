
import React from "react";
import { Activity, AlertCircle, Info } from "lucide-react";
import { WorkoutPlan as WorkoutPlanType } from "@/services/aiService";

interface WorkoutPlanProps {
  plan: WorkoutPlanType;
  onSave?: (workout: WorkoutPlanType) => void;
  onShare?: (workoutId: string) => void;
}

const WorkoutPlan: React.FC<WorkoutPlanProps> = ({ plan, onSave, onShare }) => {
  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="bg-healthcare-50 p-4 border-b border-healthcare-100">
        <div className="flex items-start">
          <div className="w-10 h-10 rounded-full bg-healthcare-100 flex items-center justify-center mr-3">
            <Activity className="h-5 w-5 text-healthcare-600" />
          </div>
          <div>
            <h3 className="font-medium text-healthcare-900">{plan.condition}</h3>
            <p className="text-sm text-healthcare-700">{plan.goal}</p>
          </div>
        </div>
      </div>
      
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 border-b">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
            <Calendar className="h-4 w-4 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Duration</p>
            <p className="font-medium">{plan.duration}</p>
          </div>
        </div>
        
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
            <Clock className="h-4 w-4 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Frequency</p>
            <p className="font-medium">{plan.frequency}</p>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <h4 className="font-medium mb-4">Recommended Exercises</h4>
        <div className="space-y-4">
          {plan.exercises.map((exercise, index) => (
            <div key={index} className="border rounded-lg p-3 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start">
                <h5 className="font-medium">{exercise.name}</h5>
                <span className="text-sm text-gray-500">
                  {exercise.sets} sets x {exercise.reps} reps
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-2">{exercise.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-4 bg-amber-50 border-t border-amber-100">
        <div className="flex items-start">
          <AlertCircle className="h-5 w-5 text-amber-500 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-medium text-amber-800 mb-2">Precautions</h4>
            <ul className="space-y-1">
              {Array.isArray(plan.precautions) ? (
                plan.precautions.map((precaution, index) => (
                  <li key={index} className="text-sm text-amber-700 flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    {precaution}
                  </li>
                ))
              ) : (
                <li className="text-sm text-amber-700 flex items-start">
                  <span className="text-amber-600 mr-2">•</span>
                  {plan.precautions}
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
      
      {(onSave || onShare) && (
        <div className="p-4 border-t flex gap-3 justify-end">
          {onSave && (
            <button 
              onClick={() => onSave(plan)}
              className="px-4 py-2 bg-healthcare-500 text-white rounded hover:bg-healthcare-600 transition"
            >
              Save Plan
            </button>
          )}
          {onShare && (
            <button 
              onClick={() => onShare('workout-1')}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition"
            >
              Share with Doctor
            </button>
          )}
        </div>
      )}
    </div>
  );
};

// Creating local components for icons we need
const Calendar = ({ className, size }: { className?: string; size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width={size}
    height={size}
  >
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
);

const Clock = ({ className, size }: { className?: string; size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width={size}
    height={size}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export default WorkoutPlan;
