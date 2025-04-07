
import React, { useState } from "react";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import PrescriptionUpload from "@/components/Prescription/PrescriptionUpload";
import PrescriptionAnalysis from "@/components/Prescription/PrescriptionAnalysis";
import { PrescriptionAnalysis as AnalysisType } from "@/services/aiService";

const Prescriptions: React.FC = () => {
  const [analysis, setAnalysis] = useState<AnalysisType | null>(null);
  
  const handleAnalysisComplete = (result: AnalysisType) => {
    setAnalysis(result);
  };
  
  const handleReset = () => {
    setAnalysis(null);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="healthcare-container py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Prescription Analysis</h1>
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
      </main>
      <Footer />
    </div>
  );
};

export default Prescriptions;
