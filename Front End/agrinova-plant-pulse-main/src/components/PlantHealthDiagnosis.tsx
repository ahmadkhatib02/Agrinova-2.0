import { useState, useRef } from "react";
import { Camera, Upload, Loader2, CheckCircle2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { detectPlantDisease } from "@/lib/plantAPI";

interface DiagnosisResult {
  status: "healthy" | "unhealthy";
  plantName: string;
  diseaseType?: string;
}

interface PlantHealthDiagnosisProps {
  plantId: string;
  plantName: string;
}

const PlantHealthDiagnosis = ({ plantId, plantName }: PlantHealthDiagnosisProps) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (file: File) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    try {
      // Show preview
      const imageUrl = URL.createObjectURL(file);
      setPreviewImage(imageUrl);

      setIsAnalyzing(true);
      setResult(null);

      // Call the backend API
      const response = await detectPlantDisease(file);

      // Parse the response
      const prediction = response.prediction || "";
      const advice = response.advice || "";

      // Extract disease type from prediction if available
      let diseaseType: string | undefined;
      if (prediction && prediction.includes("(")) {
        const match = prediction.match(/(.+?)\s*\(/);
        if (match) {
          diseaseType = match[1].trim();
        }
      }

      setResult({
        status: diseaseType ? "unhealthy" : "healthy",
        plantName: plantName,
        diseaseType: diseaseType,
      });

      toast.success("Analysis complete!");
    } catch (error: any) {
      console.error("Error analyzing image:", error);
      toast.error(error.message || "Failed to analyze image. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="glass-card border-0">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary" />
          AI Health Diagnosis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Upload a leaf image to get an instant AI-powered health assessment for {plantName}
        </p>

        {/* Upload Area */}
        <div className="space-y-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />

          {!previewImage ? (
            <div
              onClick={triggerFileInput}
              className="border-2 border-dashed border-glass-border rounded-xl p-12 text-center cursor-pointer hover:border-primary transition-smooth glass-card"
            >
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Upload className="h-8 w-8 text-accent" />
                </div>
                <p className="text-sm text-muted-foreground mb-1 font-medium">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-muted-foreground">PNG, JPG up to 5MB</p>
              </div>
            </div>
          ) : (
            <div className="relative rounded-xl overflow-hidden">
              <img
                src={previewImage}
                alt="Leaf preview"
                className="w-full h-64 object-cover rounded-xl"
              />
              {!isAnalyzing && !result && (
                <Button
                  onClick={triggerFileInput}
                  variant="secondary"
                  size="sm"
                  className="absolute bottom-3 right-3"
                >
                  Change Image
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Loading State */}
        {isAnalyzing && (
          <div className="flex items-center justify-center gap-3 py-6 glass-card rounded-xl">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Analyzing leaf image...</p>
          </div>
        )}

        {/* Results */}
        {result && !isAnalyzing && (
          <div className="space-y-3 glass-card rounded-xl p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Diagnosis Results</h4>
              {result.status === "healthy" ? (
                <Badge className="status-healthy">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Healthy
                </Badge>
              ) : (
                <Badge className="status-critical">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Unhealthy
                </Badge>
              )}
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Plant Identified:</span>
                <span className="font-medium">{result.plantName}</span>
              </div>

              {result.diseaseType && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Disease Detected:</span>
                  <span className="font-medium text-destructive">{result.diseaseType}</span>
                </div>
              )}
            </div>

            <Button
              onClick={triggerFileInput}
              variant="outline"
              size="sm"
              className="w-full mt-3"
            >
              Analyze Another Image
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PlantHealthDiagnosis;
