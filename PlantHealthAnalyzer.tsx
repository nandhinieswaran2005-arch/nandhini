"use client";

import { useState, useRef, ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Upload, 
  Leaf, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  CheckCircle,
  XCircle,
  Sun,
  Thermometer,
  Smile,
  Frown,
  Meh,
  Droplets,
  Wind
} from "lucide-react";

interface PlantAnalysis {
  id: string;
  imageUrl: string;
  plantName: string;
  healthScore: number;
  mood: "happy" | "neutral" | "stressed";
  temperature: {
    min: number;
    max: number;
    current: number;
  };
  sunlight: {
    type: "low" | "medium" | "high" | "full";
    hours: number;
  };
  watering: {
    frequency: string;
    amount: string;
  };
  humidity: {
    min: number;
    max: number;
    current: number;
  };
  issues: {
    name: string;
    severity: "low" | "medium" | "high";
    description: string;
  }[];
  careRecommendations: string[];
  date: string;
  time: string;
}

const mockPlantDatabase = [
  {
    name: "Fiddle Leaf Fig",
    temperature: { min: 18, max: 24 },
    sunlight: { type: "medium", hours: 6 },
    watering: { frequency: "Weekly", amount: "Medium" },
    humidity: { min: 40, max: 60 }
  },
  {
    name: "Snake Plant",
    temperature: { min: 15, max: 27 },
    sunlight: { type: "low", hours: 4 },
    watering: { frequency: "Bi-weekly", amount: "Low" },
    humidity: { min: 30, max: 50 }
  },
  {
    name: "Peace Lily",
    temperature: { min: 18, max: 24 },
    sunlight: { type: "low", hours: 3 },
    watering: { frequency: "Weekly", amount: "High" },
    humidity: { min: 50, max: 70 }
  },
  {
    name: "Monstera Deliciosa",
    temperature: { min: 18, max: 30 },
    sunlight: { type: "medium", hours: 5 },
    watering: { frequency: "Weekly", amount: "Medium" },
    humidity: { min: 60, max: 80 }
  },
  {
    name: "Pothos",
    temperature: { min: 15, max: 25 },
    sunlight: { type: "low", hours: 4 },
    watering: { frequency: "Weekly", amount: "Medium" },
    humidity: { min: 40, max: 60 }
  },
  {
    name: "ZZ Plant",
    temperature: { min: 18, max: 26 },
    sunlight: { type: "low", hours: 3 },
    watering: { frequency: "Monthly", amount: "Low" },
    humidity: { min: 30, max: 50 }
  }
];

const generateMockAnalysis = (plantName: string): PlantAnalysis => {
  const plantData = mockPlantDatabase.find(p => p.name === plantName) || mockPlantDatabase[0];
  
  // Generate random health score (60-100)
  const healthScore = Math.floor(Math.random() * 41) + 60;
  
  // Determine mood based on health score
  let mood: "happy" | "neutral" | "stressed" = "neutral";
  if (healthScore >= 85) mood = "happy";
  else if (healthScore < 70) mood = "stressed";
  
  // Generate random issues
  const issues = [];
  const issueCount = Math.floor(Math.random() * 3);
  const possibleIssues = [
    { name: "Overwatering", severity: "high", description: "Soil is too wet, causing root rot" },
    { name: "Underwatering", severity: "medium", description: "Soil is too dry for optimal growth" },
    { name: "Nutrient Deficiency", severity: "medium", description: "Yellowing leaves indicate lack of nutrients" },
    { name: "Pest Infestation", severity: "high", description: "Visible insects on leaves and stems" },
    { name: "Sunburn", severity: "medium", description: "Brown spots from excessive direct sunlight" },
    { name: "Root Bound", severity: "low", description: "Roots are filling the pot with limited space" }
  ];
  
  for (let i = 0; i < issueCount; i++) {
    const randomIssue = possibleIssues[Math.floor(Math.random() * possibleIssues.length)];
    issues.push({ ...randomIssue });
  }
  
  // Generate care recommendations based on issues
  const careRecommendations = [];
  if (issues.some(i => i.name.includes("Overwatering"))) {
    careRecommendations.push("Allow soil to dry between waterings");
    careRecommendations.push("Ensure pot has proper drainage holes");
  }
  if (issues.some(i => i.name.includes("Underwatering"))) {
    careRecommendations.push("Increase watering frequency");
    careRecommendations.push("Check soil moisture before watering");
  }
  if (issues.some(i => i.name.includes("Nutrient"))) {
    careRecommendations.push("Apply balanced fertilizer monthly");
    careRecommendations.push("Use nutrient-rich potting soil");
  }
  if (issues.some(i => i.name.includes("Pest"))) {
    careRecommendations.push("Apply neem oil solution to affected areas");
    careRecommendations.push("Isolate plant to prevent spreading");
  }
  if (issues.some(i => i.name.includes("Sunburn"))) {
    careRecommendations.push("Move to a location with indirect sunlight");
    careRecommendations.push("Use sheer curtains to filter light");
  }
  if (issues.some(i => i.name.includes("Root"))) {
    careRecommendations.push("Repot into a container 2 inches larger");
    careRecommendations.push("Use fresh, well-draining soil");
  }
  
  // Add general care tips if no specific issues
  if (careRecommendations.length === 0) {
    careRecommendations.push("Continue current care routine");
    careRecommendations.push("Monitor for any changes in plant appearance");
    careRecommendations.push("Rotate plant periodically for even growth");
  }
  
  // Generate current conditions with slight variations
  const currentTemp = Math.floor(Math.random() * (plantData.temperature.max - plantData.temperature.min + 1)) + plantData.temperature.min;
  const currentHumidity = Math.floor(Math.random() * (plantData.humidity.max - plantData.humidity.min + 1)) + plantData.humidity.min;
  
  return {
    id: Date.now().toString(),
    imageUrl: "",
    plantName,
    healthScore,
    mood,
    temperature: {
      min: plantData.temperature.min,
      max: plantData.temperature.max,
      current: currentTemp
    },
    sunlight: {
      type: plantData.sunlight.type,
      hours: plantData.sunlight.hours
    },
    watering: {
      frequency: plantData.watering.frequency,
      amount: plantData.watering.amount
    },
    humidity: {
      min: plantData.humidity.min,
      max: plantData.humidity.max,
      current: currentHumidity
    },
    issues,
    careRecommendations,
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
};

export default function PlantHealthAnalyzer() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<PlantAnalysis | null>(null);
  const [history, setHistory] = useState<PlantAnalysis[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [plantName, setPlantName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.match("image/jpeg|image/png")) {
        alert("Please upload a JPG or PNG image");
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedImage(event.target.result as string);
          setIsAnalyzing(true);
          
          // Simulate analysis delay
          setTimeout(() => {
            if (plantName.trim()) {
              const mockResult = generateMockAnalysis(plantName);
              setAnalysisResult(mockResult);
              setHistory(prev => [mockResult, ...prev]);
            }
            setIsAnalyzing(false);
          }, 2000);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (!file.type.match("image/jpeg|image/png")) {
        alert("Please upload a JPG or PNG image");
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedImage(event.target.result as string);
          setIsAnalyzing(true);
          
          // Simulate analysis delay
          setTimeout(() => {
            if (plantName.trim()) {
              const mockResult = generateMockAnalysis(plantName);
              setAnalysisResult(mockResult);
              setHistory(prev => [mockResult, ...prev]);
            }
            setIsAnalyzing(false);
          }, 2000);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredHistory = history.filter(item => 
    item.plantName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getHealthColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high": return <XCircle className="h-4 w-4" />;
      case "medium": return <AlertTriangle className="h-4 w-4" />;
      case "low": return <CheckCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  const getMoodIcon = (mood: string) => {
    switch (mood) {
      case "happy": return <Smile className="h-5 w-5 text-green-500" />;
      case "neutral": return <Meh className="h-5 w-5 text-yellow-500" />;
      case "stressed": return <Frown className="h-5 w-5 text-red-500" />;
      default: return null;
    }
  };

  const getSunlightLabel = (type: string) => {
    switch (type) {
      case "low": return "Low Light";
      case "medium": return "Medium Light";
      case "high": return "Bright Light";
      case "full": return "Full Sun";
      default: return type;
    }
  };

  const getSunlightColor = (type: string) => {
    switch (type) {
      case "low": return "bg-blue-100 text-blue-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "high": return "bg-orange-100 text-orange-800";
      case "full": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getWateringColor = (amount: string) => {
    switch (amount.toLowerCase()) {
      case "low": return "bg-blue-100 text-blue-800";
      case "medium": return "bg-green-100 text-green-800";
      case "high": return "bg-teal-100 text-teal-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Leaf className="h-8 w-8 text-green-600" />
            <h1 className="text-3xl font-bold text-green-800">Plant Health Analyzer</h1>
          </div>
          <p className="text-green-600">Upload a photo and identify any plant for health analysis</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Upload & Results */}
          <div className="space-y-8">
            {/* Upload Section */}
            <Card className="border-2 border-dashed border-green-300 bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Analyze Your Plant
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div 
                  className="flex flex-col items-center justify-center p-8 rounded-lg border-2 border-dashed border-green-200 bg-green-50 hover:bg-green-100 transition-colors cursor-pointer"
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-12 w-12 text-green-500 mb-4" />
                  <p className="text-center text-green-700 mb-2">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-sm text-green-600">JPG, PNG (Max 5MB)</p>
                  <Input 
                    type="file" 
                    ref={fileInputRef}
                    className="hidden" 
                    onChange={handleImageUpload}
                    accept="image/jpeg, image/png"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-green-800">Plant Name</label>
                  <Input
                    placeholder="Enter plant name (e.g., Monstera, Snake Plant)"
                    value={plantName}
                    onChange={(e) => setPlantName(e.target.value)}
                  />
                  <p className="text-xs text-green-600">
                    We support analysis for any plant species
                  </p>
                </div>
                
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={!selectedImage || !plantName.trim() || isAnalyzing}
                  onClick={() => {
                    if (plantName.trim()) {
                      setIsAnalyzing(true);
                      setTimeout(() => {
                        const mockResult = generateMockAnalysis(plantName);
                        setAnalysisResult(mockResult);
                        setHistory(prev => [mockResult, ...prev]);
                        setIsAnalyzing(false);
                      }, 2000);
                    }
                  }}
                >
                  {isAnalyzing ? "Analyzing..." : "Analyze Plant"}
                </Button>
              </CardContent>
            </Card>

            {/* Image Preview */}
            {selectedImage && (
              <Card>
                <CardHeader>
                  <CardTitle>Image Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center">
                    <div className="relative">
                      <img 
                        src={selectedImage} 
                        alt="Uploaded plant" 
                        className="rounded-lg max-h-64 object-contain border border-green-200"
                      />
                      {isAnalyzing && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                          <div className="text-center">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500 mb-2"></div>
                            <p className="text-white font-medium">Analyzing plant health...</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Analysis Results */}
            {analysisResult && !isAnalyzing && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Analysis Results</span>
                    <div className="flex items-center gap-2">
                      <Badge 
                        className={`text-lg px-3 py-1 ${getHealthColor(analysisResult.healthScore)}`}
                      >
                        {analysisResult.healthScore}% Healthy
                      </Badge>
                      <div className="flex items-center gap-1">
                        {getMoodIcon(analysisResult.mood)}
                        <span className="capitalize text-sm">
                          {analysisResult.mood}
                        </span>
                      </div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                    <div>
                      <h3 className="text-xl font-semibold">{analysisResult.plantName}</h3>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{new Date(analysisResult.date).toLocaleDateString()}</span>
                        <Clock className="h-4 w-4 ml-3 mr-1" />
                        <span>{analysisResult.time}</span>
                      </div>
                    </div>
                  </div>

                  {/* Plant Requirements */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                      <div className="flex items-center gap-2 mb-2">
                        <Thermometer className="h-5 w-5 text-blue-500" />
                        <h4 className="font-semibold">Temperature</h4>
                      </div>
                      <div className="flex items-end gap-2">
                        <div className="text-2xl font-bold text-blue-700">
                          {analysisResult.temperature.current}°C
                        </div>
                        <div className="text-sm text-gray-600">
                          Optimal: {analysisResult.temperature.min}°C - {analysisResult.temperature.max}°C
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                      <div className="flex items-center gap-2 mb-2">
                        <Sun className="h-5 w-5 text-yellow-500" />
                        <h4 className="font-semibold">Sunlight</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`${getSunlightColor(analysisResult.sunlight.type)}`}>
                          {getSunlightLabel(analysisResult.sunlight.type)}
                        </Badge>
                        <span className="text-sm text-gray-600">
                          {analysisResult.sunlight.hours} hours/day
                        </span>
                      </div>
                    </div>
                    
                    <div className="bg-teal-50 p-4 rounded-lg border border-teal-100">
                      <div className="flex items-center gap-2 mb-2">
                        <Droplets className="h-5 w-5 text-teal-500" />
                        <h4 className="font-semibold">Watering</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`${getWateringColor(analysisResult.watering.amount)}`}>
                          {analysisResult.watering.amount}
                        </Badge>
                        <span className="text-sm text-gray-600">
                          {analysisResult.watering.frequency}
                        </span>
                      </div>
                    </div>
                    
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                      <div className="flex items-center gap-2 mb-2">
                        <Wind className="h-5 w-5 text-purple-500" />
                        <h4 className="font-semibold">Humidity</h4>
                      </div>
                      <div className="flex items-end gap-2">
                        <div className="text-2xl font-bold text-purple-700">
                          {analysisResult.humidity.current}%
                        </div>
                        <div className="text-sm text-gray-600">
                          Optimal: {analysisResult.humidity.min}% - {analysisResult.humidity.max}%
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Health Issues */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center">
                      <AlertTriangle className="h-4 w-4 mr-2 text-yellow-500" />
                      Detected Issues
                    </h4>
                    <div className="space-y-2">
                      {analysisResult.issues.length > 0 ? (
                        analysisResult.issues.map((issue, index) => (
                          <div 
                            key={index} 
                            className="flex items-start p-3 rounded-lg border border-gray-200"
                          >
                            <div className={`p-2 rounded-full mr-3 ${getSeverityColor(issue.severity)}`}>
                              {getSeverityIcon(issue.severity)}
                            </div>
                            <div>
                              <div className="flex items-center">
                                <h5 className="font-medium">{issue.name}</h5>
                                <Badge className={`ml-2 ${getSeverityColor(issue.severity)}`}>
                                  {issue.severity.charAt(0).toUpperCase() + issue.severity.slice(1)}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 mt-1">{issue.description}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="flex items-center p-4 bg-green-50 rounded-lg border border-green-200">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                          <span className="text-green-700">No issues detected! Your plant is healthy.</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Care Recommendations */}
                  <div>
                    <h4 className="font-semibold mb-2">Care Recommendations</h4>
                    <ul className="space-y-2">
                      {analysisResult.careRecommendations.map((rec, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-500 mr-2">•</span>
                          <span className="text-gray-700">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - History */}
          <div>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Analysis History</span>
                  <div className="relative w-48">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
                    <Input
                      placeholder="Search plants..."
                      className="pl-8"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {filteredHistory.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Leaf className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                    <p>No analysis history found</p>
                    <p className="text-sm mt-2">Analyze a plant to see results here</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {filteredHistory.map((item) => (
                      <Card 
                        key={item.id} 
                        className="cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => setAnalysisResult(item)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start">
                            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mr-3" />
                            <div className="flex-1">
                              <div className="flex justify-between">
                                <h3 className="font-semibold">{item.plantName}</h3>
                                <div className="flex flex-col items-end">
                                  <Badge 
                                    className={`px-2 py-1 ${getHealthColor(item.healthScore)}`}
                                  >
                                    {item.healthScore}%
                                  </Badge>
                                  <div className="flex items-center mt-1">
                                    {getMoodIcon(item.mood)}
                                    <span className="text-xs capitalize ml-1">{item.mood}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center text-xs text-gray-500 mt-1">
                                <Calendar className="h-3 w-3 mr-1" />
                                <span>{new Date(item.date).toLocaleDateString()}</span>
                                <Clock className="h-3 w-3 ml-2 mr-1" />
                                <span>{item.time}</span>
                              </div>
                              <div className="mt-2 flex flex-wrap gap-1">
                                <Badge className={`${getSunlightColor(item.sunlight.type)} text-xs`}>
                                  {getSunlightLabel(item.sunlight.type)}
                                </Badge>
                                <Badge className="text-xs bg-blue-100 text-blue-800">
                                  {item.temperature.current}°C
                                </Badge>
                                <Badge className="text-xs bg-purple-100 text-purple-800">
                                  {item.humidity.current}%
                                </Badge>
                              </div>
                              <div className="mt-2 flex flex-wrap gap-1">
                                {item.issues.slice(0, 2).map((issue, idx) => (
                                  <Badge 
                                    key={idx} 
                                    className={`text-xs ${getSeverityColor(issue.severity)}`}
                                  >
                                    {issue.name}
                                  </Badge>
                                ))}
                                {item.issues.length > 2 && (
                                  <Badge className="text-xs bg-gray-100 text-gray-800">
                                    +{item.issues.length - 2} more
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}