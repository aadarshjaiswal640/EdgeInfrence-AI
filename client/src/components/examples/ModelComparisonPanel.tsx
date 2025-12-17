import ModelComparisonPanel from '../ModelComparisonPanel';

export default function ModelComparisonPanelExample() {
  return (
    <div className="p-6">
      <ModelComparisonPanel
        original={{
          name: "MobileNetV2",
          size: 14.2,
          inferenceTime: 45.3,
          accuracy: 92.8,
          memoryUsage: 28.5
        }}
        quantized={{
          name: "MobileNetV2 (Quantized)",
          size: 3.6,
          inferenceTime: 18.7,
          accuracy: 91.2,
          memoryUsage: 7.3
        }}
      />
    </div>
  );
}
