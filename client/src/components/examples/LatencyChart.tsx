import LatencyChart from '../LatencyChart';

export default function LatencyChartExample() {
  const mockData = Array.from({ length: 50 }, (_, i) => ({
    timestamp: `${i}s`,
    latency: 15 + Math.random() * 20 + Math.sin(i / 5) * 10,
  }));

  return (
    <div className="p-6">
      <LatencyChart 
        data={mockData} 
        p50={23.4}
        p95={38.7}
        p99={45.2}
      />
    </div>
  );
}
