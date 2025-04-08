
import React, { useState } from "react";
import PrescriptionUpload from "@/components/Prescription/PrescriptionUpload";
import PrescriptionAnalysis from "@/components/Prescription/PrescriptionAnalysis";
import { PrescriptionAnalysis as AnalysisType } from "@/services/aiService";
import { Container } from "@/components/ui/container";

const Prescriptions: React.FC = () => {
  const [analysis, setAnalysis] = useState<AnalysisType | null>(null);
  
  const handleAnalysisComplete = (result: AnalysisType) => {
    setAnalysis(result);
  };
  
  const handleReset = () => {
    setAnalysis(null);
  };
  
  return (
    <Container>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-gradient">Prescription Analysis</h1>
          <p className="text-gray-600">
            Upload your prescription for AI analysis and get personalized health recommendations
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          {!analysis ? (
            <PrescriptionUpload onAnalysisComplete={handleAnalysisComplete} />
          ) : (
            <PrescriptionAnalysis analysis={analysis} onReset={handleReset} />
          )}
        </div>
      </div>
    </Container>
  );
};

export default Prescriptions;
