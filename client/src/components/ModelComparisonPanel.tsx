import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ModelMetrics {
  name: string;
  size: number;
  inferenceTime: number;
  accuracy: number;
  memoryUsage: number;
}

interface ModelComparisonPanelProps {
  original: ModelMetrics;
  quantized: ModelMetrics;
}

export default function ModelComparisonPanel({ original, quantized }: ModelComparisonPanelProps) {
  const improvement = {
    size: ((original.size - quantized.size) / original.size * 100).toFixed(1),
    inferenceTime: ((original.inferenceTime - quantized.inferenceTime) / original.inferenceTime * 100).toFixed(1),
    memoryUsage: ((original.memoryUsage - quantized.memoryUsage) / original.memoryUsage * 100).toFixed(1),
  };

  return (
    <Card className="p-6">
      <h3 className="text-xl font-semibold mb-6">Model Performance Comparison</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Metric</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Original</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Quantized</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Improvement</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-4 px-4 text-sm font-medium">Model Size</td>
              <td className="py-4 px-4 text-right">
                <span className="font-mono font-semibold" data-testid="size-original">{original.size} MB</span>
              </td>
              <td className="py-4 px-4 text-right">
                <span className="font-mono font-semibold" data-testid="size-quantized">{quantized.size} MB</span>
              </td>
              <td className="py-4 px-4 text-right">
                <Badge variant="default" className="font-mono">
                  ↓ {improvement.size}%
                </Badge>
              </td>
            </tr>
            <tr className="border-b">
              <td className="py-4 px-4 text-sm font-medium">Inference Time</td>
              <td className="py-4 px-4 text-right">
                <span className="font-mono font-semibold" data-testid="inference-original">{original.inferenceTime} ms</span>
              </td>
              <td className="py-4 px-4 text-right">
                <span className="font-mono font-semibold" data-testid="inference-quantized">{quantized.inferenceTime} ms</span>
              </td>
              <td className="py-4 px-4 text-right">
                <Badge variant="default" className="font-mono">
                  ↓ {improvement.inferenceTime}%
                </Badge>
              </td>
            </tr>
            <tr className="border-b">
              <td className="py-4 px-4 text-sm font-medium">Accuracy</td>
              <td className="py-4 px-4 text-right">
                <span className="font-mono font-semibold" data-testid="accuracy-original">{original.accuracy}%</span>
              </td>
              <td className="py-4 px-4 text-right">
                <span className="font-mono font-semibold" data-testid="accuracy-quantized">{quantized.accuracy}%</span>
              </td>
              <td className="py-4 px-4 text-right">
                <Badge variant="secondary" className="font-mono">
                  ↓ {(original.accuracy - quantized.accuracy).toFixed(1)}%
                </Badge>
              </td>
            </tr>
            <tr>
              <td className="py-4 px-4 text-sm font-medium">Memory Usage</td>
              <td className="py-4 px-4 text-right">
                <span className="font-mono font-semibold" data-testid="memory-original">{original.memoryUsage} MB</span>
              </td>
              <td className="py-4 px-4 text-right">
                <span className="font-mono font-semibold" data-testid="memory-quantized">{quantized.memoryUsage} MB</span>
              </td>
              <td className="py-4 px-4 text-right">
                <Badge variant="default" className="font-mono">
                  ↓ {improvement.memoryUsage}%
                </Badge>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  );
}
