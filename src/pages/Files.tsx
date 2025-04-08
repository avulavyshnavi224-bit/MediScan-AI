
import React, { useState } from "react";
import { Container } from "@/components/ui/container";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Upload, File, FileText, Image, FilePlus } from "lucide-react";
import { cn } from "@/lib/utils";

// Define the FileItem interface
interface FileItem {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadDate: string;
  url: string;
  category: 'prescription' | 'report' | 'other';
}

const Files: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([
    {
      id: "1",
      name: "Prescription_July2025.pdf",
      type: "application/pdf",
      size: "1.2 MB",
      uploadDate: "2025-07-12",
      url: "#",
      category: "prescription"
    },
    {
      id: "2",
      name: "BloodTest_2025.pdf",
      type: "application/pdf",
      size: "3.4 MB",
      uploadDate: "2025-06-28",
      url: "#",
      category: "report"
    },
    {
      id: "3",
      name: "XRay_Chest.jpg",
      type: "image/jpeg",
      size: "5.1 MB",
      uploadDate: "2025-06-15",
      url: "#",
      category: "report"
    }
  ]);

  const [isDragging, setIsDragging] = useState(false);
  const [selectedTab, setSelectedTab] = useState("all");
  const { toast } = useToast();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = event.target.files;
    if (fileList && fileList.length > 0) {
      // In a real app, you would upload the file to a server here
      // For this demo, we'll just add it to our local state
      const newFiles: FileItem[] = Array.from(fileList).map((file, index) => {
        return {
          id: `new-${Date.now()}-${index}`,
          name: file.name,
          type: file.type,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          uploadDate: new Date().toISOString().split('T')[0],
          url: "#",
          category: file.name.toLowerCase().includes('prescription') ? 'prescription' : 'report'
        };
      });
      
      setFiles([...newFiles, ...files]);
      
      toast({
        title: "Files Uploaded",
        description: `Successfully uploaded ${newFiles.length} file(s)`,
      });
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    const fileList = e.dataTransfer.files;
    if (fileList && fileList.length > 0) {
      // Similar to handleFileUpload
      const newFiles: FileItem[] = Array.from(fileList).map((file, index) => {
        return {
          id: `new-${Date.now()}-${index}`,
          name: file.name,
          type: file.type,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          uploadDate: new Date().toISOString().split('T')[0],
          url: "#",
          category: file.name.toLowerCase().includes('prescription') ? 'prescription' : 'report'
        };
      });
      
      setFiles([...newFiles, ...files]);
      
      toast({
        title: "Files Uploaded",
        description: `Successfully uploaded ${newFiles.length} file(s)`,
      });
    }
  };

  const deleteFile = (id: string) => {
    setFiles(files.filter(file => file.id !== id));
    toast({
      title: "File Deleted",
      description: "The file has been removed successfully",
    });
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) {
      return <Image className="text-blue-500" size={24} />;
    } else if (type.includes('pdf')) {
      return <FileText className="text-red-500" size={24} />;
    } else {
      return <File className="text-gray-500" size={24} />;
    }
  };

  const filteredFiles = files.filter(file => {
    if (selectedTab === "all") return true;
    return file.category === selectedTab;
  });

  return (
    <Container>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gradient mb-4">Medical Files</h1>
        <p className="text-muted-foreground mb-8">Upload and manage your medical reports and prescriptions</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Upload Files</CardTitle>
                <CardDescription>
                  Upload your prescription or medical reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div 
                  className={cn(
                    "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
                    isDragging ? "border-primary bg-primary/10" : "border-border hover:border-primary/50 hover:bg-primary/5"
                  )}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('file-upload')?.click()}
                >
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Drop Files Here</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    or click to browse from your device
                  </p>
                  <Button className="w-full">
                    <FilePlus className="mr-2 h-4 w-4" />
                    Select Files
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-2">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Your Files</CardTitle>
                <Tabs defaultValue="all" value={selectedTab} onValueChange={setSelectedTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="all">All Files</TabsTrigger>
                    <TabsTrigger value="prescription">Prescriptions</TabsTrigger>
                    <TabsTrigger value="report">Reports</TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardHeader>
              <CardContent>
                {filteredFiles.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Files Found</h3>
                    <p className="text-muted-foreground text-sm">
                      Upload some files to see them here
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredFiles.map(file => (
                      <div key={file.id} className="flex items-center p-3 border border-sidebar-border rounded-lg hover:bg-primary/5 transition-colors">
                        <div className="mr-3">
                          {getFileIcon(file.type)}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-white">{file.name}</h4>
                          <div className="flex text-xs text-muted-foreground mt-1 gap-2">
                            <span>{file.size}</span>
                            <span>•</span>
                            <span>{file.uploadDate}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" onClick={() => window.open(file.url, '_blank')}>
                            View
                          </Button>
                          <Button variant="destructive" size="sm" onClick={() => deleteFile(file.id)}>
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Files;
