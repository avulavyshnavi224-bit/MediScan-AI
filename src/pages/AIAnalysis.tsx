
import React, { useState } from "react";
import { Container } from "@/components/ui/container";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Mic, Upload, BarChart3, BrainCircuit, MessageSquare, AlarmClock, Activity } from "lucide-react";
import { toast } from "sonner";

interface AnalysisResult {
  emotion: {
    primary: string;
    secondary: string;
    score: number;
  };
  markers: {
    depression: number;
    anxiety: number;
    ptsd: number;
    stress: number;
  };
  wordAnalysis: {
    category: string;
    words: string[];
    frequency: number;
  }[];
  recommendations: string[];
}

const mockAnalysisResult: AnalysisResult = {
  emotion: {
    primary: "Sadness",
    secondary: "Fear",
    score: 78
  },
  markers: {
    depression: 65,
    anxiety: 48,
    ptsd: 12,
    stress: 72
  },
  wordAnalysis: [
    {
      category: "Negative Self-Reference",
      words: ["can't", "never", "hopeless"],
      frequency: 14
    },
    {
      category: "Sleep Disturbance",
      words: ["tired", "insomnia", "awake"],
      frequency: 8
    },
    {
      category: "Anxiety Indicators",
      words: ["worried", "nervous", "panic"],
      frequency: 6
    }
  ],
  recommendations: [
    "Consider depression screening using PHQ-9",
    "Evaluate sleep patterns with sleep diary",
    "Follow up on potential anxiety symptoms",
    "Conduct stress assessment"
  ]
};

const AIAnalysis: React.FC = () => {
  const [text, setText] = useState<string>("");
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };
  
  const handleRecordToggle = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };
  
  const startRecording = () => {
    setIsRecording(true);
    toast.info("Recording started", {
      description: "Speak clearly into your microphone"
    });
    // In a real app, this would access the microphone and start recording
  };
  
  const stopRecording = () => {
    setIsRecording(false);
    toast.success("Recording complete", {
      description: "Your audio has been captured for analysis"
    });
    // Mock text from recording
    setText("I've been feeling so tired lately. I just can't seem to get enough sleep no matter how early I go to bed. I wake up in the middle of the night with my heart racing, worried about everything. Sometimes I feel so hopeless about my situation. I've been having these flashbacks too, they really make me nervous and I can panic when they happen.");
  };
  
  const handleUpload = () => {
    // In a real app, this would open a file dialog
    toast.info("File upload coming soon", {
      description: "This feature is under development"
    });
  };
  
  const handleAnalyze = () => {
    if (!text.trim()) {
      toast.error("No text to analyze", {
        description: "Please record or type patient interaction"
      });
      return;
    }
    
    setIsAnalyzing(true);
    setProgress(0);
    
    // Simulate analysis process
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setResult(mockAnalysisResult);
          toast.success("Analysis complete", {
            description: "Mental health markers have been identified"
          });
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };
  
  return (
    <Container className="py-8">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-gradient mb-2">AI Mental Health Analysis</h1>
        <p className="text-muted-foreground">Analyze patient interactions to detect early signs of mental health concerns</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass-card animate-scale-in">
          <CardHeader>
            <CardTitle className="text-gradient">Input</CardTitle>
            <CardDescription className="text-muted-foreground">
              Record, upload, or type patient interaction
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="record" className="mb-4">
              <TabsList className="grid grid-cols-3 mb-4">
                <TabsTrigger value="record" className="flex items-center gap-2">
                  <Mic size={16} />
                  <span>Record</span>
                </TabsTrigger>
                <TabsTrigger value="upload" className="flex items-center gap-2">
                  <Upload size={16} />
                  <span>Upload</span>
                </TabsTrigger>
                <TabsTrigger value="type" className="flex items-center gap-2">
                  <MessageSquare size={16} />
                  <span>Type</span>
                </TabsTrigger>
              </TabsList>
              <TabsContent value="record">
                <div className="flex flex-col items-center">
                  <Button 
                    onClick={handleRecordToggle}
                    variant={isRecording ? "destructive" : "default"}
                    className="mb-4 relative"
                  >
                    {isRecording ? (
                      <>
                        <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full animate-pulse"></span>
                        Stop Recording
                      </>
                    ) : "Start Recording"}
                  </Button>
                  {isRecording && (
                    <div className="w-full flex justify-center mb-4">
                      <Activity className="h-12 w-full text-primary animate-pulse" />
                    </div>
                  )}
                  <p className="text-sm text-muted-foreground">
                    {isRecording 
                      ? "Recording in progress... Speak clearly" 
                      : "Click to start recording patient interaction"}
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="upload">
                <div className="flex flex-col items-center">
                  <Button onClick={handleUpload} className="mb-2">Upload Audio File</Button>
                  <p className="text-sm text-muted-foreground text-center">
                    Supported formats: MP3, WAV, M4A (max 30min)
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="type">
                <Textarea 
                  placeholder="Enter patient interaction text here..."
                  className="min-h-32 healthcare-input"
                  value={text}
                  onChange={handleTextChange}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter>
            <Button 
              onClick={handleAnalyze} 
              className="w-full healthcare-button-primary"
              disabled={isAnalyzing || !text.trim()}
            >
              <BrainCircuit className="mr-2 h-4 w-4" />
              {isAnalyzing ? "Analyzing..." : "Analyze Interaction"}
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="glass-card animate-scale-in">
          <CardHeader>
            <CardTitle className="text-gradient">Analysis Results</CardTitle>
            <CardDescription className="text-muted-foreground">
              AI-detected patterns and mental health markers
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isAnalyzing ? (
              <div className="space-y-4">
                <p className="text-center text-muted-foreground">Analyzing patient interaction...</p>
                <Progress value={progress} className="h-2" />
                <div className="flex flex-col items-center">
                  <BrainCircuit className="h-12 w-12 text-primary animate-pulse" />
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Emotional Analysis</h3>
                  <div className="bg-black/40 p-4 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground">Primary Emotion:</span>
                      <span className="font-medium text-primary">{result.emotion.primary}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground">Secondary Emotion:</span>
                      <span className="font-medium text-blue-400">{result.emotion.secondary}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Confidence Score:</span>
                      <span className="font-medium">{result.emotion.score}%</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2">Mental Health Markers</h3>
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-sm">
                        <span>Depression</span>
                        <span>{result.markers.depression}%</span>
                      </div>
                      <Progress value={result.markers.depression} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm">
                        <span>Anxiety</span>
                        <span>{result.markers.anxiety}%</span>
                      </div>
                      <Progress value={result.markers.anxiety} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm">
                        <span>PTSD</span>
                        <span>{result.markers.ptsd}%</span>
                      </div>
                      <Progress value={result.markers.ptsd} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm">
                        <span>Stress</span>
                        <span>{result.markers.stress}%</span>
                      </div>
                      <Progress value={result.markers.stress} className="h-2" />
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2">Key Linguistic Patterns</h3>
                  <div className="space-y-2">
                    {result.wordAnalysis.map((analysis, index) => (
                      <div key={index} className="bg-black/40 p-3 rounded-lg">
                        <div className="flex justify-between mb-1">
                          <span className="font-medium">{analysis.category}</span>
                          <span className="text-sm text-muted-foreground">Frequency: {analysis.frequency}</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {analysis.words.map((word, idx) => (
                            <span key={idx} className="bg-primary/20 px-2 py-1 rounded text-xs">
                              {word}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6">
                <BarChart3 className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">No Analysis Results Yet</h3>
                <p className="text-muted-foreground">
                  Record or type a patient interaction and click "Analyze" to detect mental health markers
                </p>
              </div>
            )}
          </CardContent>
          {result && (
            <CardFooter className="flex-col items-start">
              <h3 className="text-lg font-semibold mb-2">Recommendations</h3>
              <ul className="space-y-2 w-full">
                {result.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2 bg-black/30 p-2 rounded-lg">
                    <AlarmClock className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </CardFooter>
          )}
        </Card>
      </div>
    </Container>
  );
};

export default AIAnalysis;
