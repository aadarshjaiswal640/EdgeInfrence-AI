import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, X, Image as ImageIcon } from "lucide-react";

interface PredictionResult {
  class: string;
  confidence: number;
}

interface InferenceMetadata {
  model: string;
  latency: number;
  timestamp: string;
}

interface ImageUploadPanelProps {
  onUpload?: (file: File) => void;
}

export default function ImageUploadPanel({ onUpload }: ImageUploadPanelProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [metadata, setMetadata] = useState<InferenceMetadata | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handleImageUpload(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(reader.result as string);
      setIsProcessing(true);
      
      setTimeout(() => {
        setPredictions([
          { class: 'Golden Retriever', confidence: 0.94 },
          { class: 'Labrador Retriever', confidence: 0.73 },
          { class: 'Yellow Lab', confidence: 0.58 },
          { class: 'Dog', confidence: 0.42 },
          { class: 'Canine', confidence: 0.31 },
        ]);
        setMetadata({
          model: 'MobileNetV2 (Quantized)',
          latency: 18.7,
          timestamp: new Date().toLocaleTimeString()
        });
        setIsProcessing(false);
      }, 1500);
    };
    reader.readAsDataURL(file);
    
    if (onUpload) onUpload(file);
  };

  const handleClear = () => {
    setUploadedImage(null);
    setPredictions([]);
    setMetadata(null);
    setIsProcessing(false);
  };

  return (
    <Card className="p-6">
      <h3 className="text-xl font-semibold mb-6">Image Inference</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          {!uploadedImage ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-md p-8 text-center transition-colors ${
                isDragging ? 'border-primary bg-primary/5' : 'border-border'
              }`}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="p-4 rounded-full bg-muted">
                  <Upload className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium mb-1">Drop image here or click to upload</p>
                  <p className="text-xs text-muted-foreground">Supports JPG, PNG (max 5MB)</p>
                </div>
                <label htmlFor="file-upload">
                  <Button variant="outline" size="sm" asChild data-testid="button-upload-image">
                    <span>
                      <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileInput}
                      />
                      Browse Files
                    </span>
                  </Button>
                </label>
              </div>
            </div>
          ) : (
            <div className="relative">
              <img 
                src={uploadedImage} 
                alt="Uploaded" 
                className="w-full h-64 object-cover rounded-md"
                data-testid="image-uploaded"
              />
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2"
                onClick={handleClear}
                data-testid="button-clear-image"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        <div>
          {isProcessing ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="mb-4">
                  <ImageIcon className="h-12 w-12 text-muted-foreground mx-auto animate-pulse" />
                </div>
                <p className="text-sm font-medium mb-2">Processing image...</p>
                <Progress value={66} className="w-48 mx-auto" />
              </div>
            </div>
          ) : predictions.length > 0 ? (
            <div>
              <h4 className="text-sm font-semibold mb-4">Predictions</h4>
              <div className="space-y-3 mb-6">
                {predictions.map((pred, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium" data-testid={`prediction-${idx}`}>{pred.class}</span>
                      <span className="text-sm font-mono font-semibold">{(pred.confidence * 100).toFixed(1)}%</span>
                    </div>
                    <Progress value={pred.confidence * 100} />
                  </div>
                ))}
              </div>

              {metadata && (
                <div className="pt-4 border-t space-y-2">
                  <h4 className="text-sm font-semibold mb-3">Inference Metadata</h4>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Model</span>
                    <span className="font-mono font-medium" data-testid="metadata-model">{metadata.model}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Latency</span>
                    <span className="font-mono font-medium" data-testid="metadata-latency">{metadata.latency}ms</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Timestamp</span>
                    <span className="font-mono font-medium">{metadata.timestamp}</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-muted-foreground">
              <div className="text-center">
                <ImageIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Upload an image to see predictions</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
