import { useQuery } from "@tanstack/react-query";
import type { Model } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ModelComparisonPanel from "@/components/ModelComparisonPanel";
import { Download, Trash2, Box } from "lucide-react";

export default function Models() {
  const { data: models = [], isLoading } = useQuery<Model[]>({
    queryKey: ['/api/models'],
  });

  const originalModel = models.find((m) => m.type === 'Original');
  const quantizedModel = models.find((m) => m.type === 'Quantized' && m.status === 'active');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Models</h1>
          <p className="text-muted-foreground">Manage AI models and their deployments</p>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading models...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {models.map((model) => (
              <Card key={model.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-md bg-primary/10">
                      <Box className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg" data-testid={`model-${model.id}`}>{model.name}</h3>
                      <p className="text-sm text-muted-foreground font-mono">Version {model.version}</p>
                    </div>
                  </div>
                  <Badge variant={model.status === 'active' ? 'default' : model.status === 'deprecated' ? 'destructive' : 'secondary'}>
                    {model.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Model Size</p>
                    <p className="text-sm font-mono font-semibold" data-testid={`size-${model.id}`}>{model.size} MB</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Accuracy</p>
                    <p className="text-sm font-mono font-semibold" data-testid={`accuracy-${model.id}`}>{model.accuracy}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Type</p>
                    <p className="text-sm font-medium">{model.type}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Created</p>
                    <p className="text-sm font-medium">{new Date(model.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-xs text-muted-foreground">Updated {new Date(model.updatedAt).toLocaleDateString()}</span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" data-testid={`button-download-${model.id}`}>
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" data-testid={`button-delete-${model.id}`}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {originalModel && quantizedModel && (
            <ModelComparisonPanel
              original={{
                name: originalModel.name,
                size: originalModel.size,
                inferenceTime: 45.3,
                accuracy: originalModel.accuracy,
                memoryUsage: 28.5
              }}
              quantized={{
                name: quantizedModel.name,
                size: quantizedModel.size,
                inferenceTime: 18.7,
                accuracy: quantizedModel.accuracy,
                memoryUsage: 7.3
              }}
            />
          )}
        </>
      )}
    </div>
  );
}
