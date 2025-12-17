// Simulated TensorFlow Lite inference
// In production, this would interface with actual TensorFlow Lite models

interface InferenceResult {
  predictions: Array<{
    class: string;
    confidence: number;
  }>;
  latency: number;
  modelVersion: string;
}

// ImageNet-like classes for MobileNetV2
const imagenetClasses = [
  'Golden Retriever', 'Labrador Retriever', 'German Shepherd', 'Bulldog', 'Beagle',
  'Poodle', 'Rottweiler', 'Yorkshire Terrier', 'Boxer', 'Dachshund',
  'Siamese Cat', 'Persian Cat', 'Maine Coon', 'Tabby Cat', 'Ragdoll',
  'Robin', 'Blue Jay', 'Cardinal', 'Sparrow', 'Eagle',
  'Rose', 'Sunflower', 'Tulip', 'Daisy', 'Orchid',
  'Oak Tree', 'Pine Tree', 'Maple Tree', 'Palm Tree', 'Birch Tree',
  'Sports Car', 'Sedan', 'SUV', 'Truck', 'Motorcycle',
  'Laptop', 'Smartphone', 'Tablet', 'Desktop Computer', 'Smartwatch',
  'Pizza', 'Hamburger', 'Sushi', 'Pasta', 'Salad',
  'Chair', 'Table', 'Couch', 'Bed', 'Desk',
];

function getRandomClasses(count: number = 5): string[] {
  const shuffled = [...imagenetClasses].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateConfidences(count: number): number[] {
  // Generate realistic confidence scores that sum to less than 1
  const confidences: number[] = [];
  let remaining = 0.95;
  
  for (let i = 0; i < count; i++) {
    if (i === 0) {
      // Top prediction: 60-95%
      confidences.push(0.6 + Math.random() * 0.35);
    } else if (i === 1) {
      // Second: 30-70% of first
      confidences.push(confidences[0] * (0.3 + Math.random() * 0.4));
    } else {
      // Others: decreasing
      confidences.push(confidences[i - 1] * (0.4 + Math.random() * 0.4));
    }
  }
  
  return confidences.sort((a, b) => b - a);
}

export async function runInference(
  imageData: Buffer | string,
  modelVersion: string = 'v2.1.0'
): Promise<InferenceResult> {
  // Simulate processing time based on model type
  const isQuantized = modelVersion.includes('Quantized') || parseFloat(modelVersion.slice(1)) >= 2.0;
  const baseLatency = isQuantized ? 18 : 45;
  const variance = isQuantized ? 8 : 15;
  const latency = baseLatency + (Math.random() - 0.5) * variance;
  
  // Simulate async processing
  await new Promise(resolve => setTimeout(resolve, latency));
  
  // Generate realistic predictions
  const classes = getRandomClasses(5);
  const confidences = generateConfidences(5);
  
  const predictions = classes.map((className, idx) => ({
    class: className,
    confidence: Math.round(confidences[idx] * 1000) / 1000
  }));
  
  return {
    predictions,
    latency: Math.round(latency * 10) / 10,
    modelVersion
  };
}

export function getModelInfo(modelVersion: string) {
  // Model specifications
  const models: Record<string, any> = {
    'v2.1.0': {
      name: 'MobileNetV2 (Quantized)',
      size: 3.6,
      accuracy: 91.2,
      type: 'Quantized',
      avgLatency: 18.7
    },
    'v2.0.5': {
      name: 'MobileNetV2 (Quantized)',
      size: 3.5,
      accuracy: 90.8,
      type: 'Quantized',
      avgLatency: 19.2
    },
    'v1.9.2': {
      name: 'MobileNetV2',
      size: 14.2,
      accuracy: 92.8,
      type: 'Original',
      avgLatency: 45.3
    }
  };
  
  return models[modelVersion] || models['v2.1.0'];
}
