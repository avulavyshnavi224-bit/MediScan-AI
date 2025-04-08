
import React, { useState } from "react";
import PrescriptionUpload from "@/components/Prescription/PrescriptionUpload";
import PrescriptionAnalysis from "@/components/Prescription/PrescriptionAnalysis";
import { PrescriptionAnalysis as AnalysisType } from "@/services/aiService";
import { Container } from "@/components/ui/container";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ManualPrescription: React.FC = () => {
  const [medicationName, setMedicationName] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Prescription Added",
      description: "Your manual prescription has been added successfully.",
    });
    // Reset form
    setMedicationName("");
    setDosage("");
    setFrequency("");
    setDuration("");
    setNotes("");
  };

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle>Enter Prescription Manually</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Medication Name</label>
            <Input 
              value={medicationName}
              onChange={(e) => setMedicationName(e.target.value)}
              placeholder="e.g., Amoxicillin"
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Dosage</label>
              <Input 
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                placeholder="e.g., 500mg"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Frequency</label>
              <Input 
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                placeholder="e.g., 3 times daily"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Duration</label>
              <Input 
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 7 days"
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Notes/Instructions</label>
            <Textarea 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Additional notes or instructions"
              rows={3}
            />
          </div>
          
          <Button type="submit" className="w-full">Add Prescription</Button>
        </form>
      </CardContent>
    </Card>
  );
};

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
      <div className="py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-gradient">Prescription Management</h1>
          <p className="text-muted-foreground">
            Upload prescriptions for AI analysis or enter them manually
          </p>
        </div>
        
        <Tabs defaultValue="upload" className="max-w-3xl mx-auto">
          <TabsList className="mb-6">
            <TabsTrigger value="upload">Analyze with AI</TabsTrigger>
            <TabsTrigger value="manual">Enter Manually</TabsTrigger>
          </TabsList>
          
          <TabsContent value="upload">
            {!analysis ? (
              <PrescriptionUpload onAnalysisComplete={handleAnalysisComplete} />
            ) : (
              <PrescriptionAnalysis analysis={analysis} onReset={handleReset} />
            )}
          </TabsContent>
          
          <TabsContent value="manual">
            <ManualPrescription />
          </TabsContent>
        </Tabs>
      </div>
    </Container>
  );
};

export default Prescriptions;
