import MetricCard from '../MetricCard';
import { Activity, Cpu, Clock, Zap } from 'lucide-react';

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <MetricCard
        icon={Activity}
        label="Total Inferences"
        value="12,547"
        trend={{ value: 12.5, isPositive: true }}
        timestamp="2s ago"
      />
      <MetricCard
        icon={Clock}
        label="Avg Latency"
        value="23.4"
        unit="ms"
        trend={{ value: 8.3, isPositive: false }}
        timestamp="2s ago"
      />
      <MetricCard
        icon={Cpu}
        label="Active Devices"
        value="5"
        timestamp="2s ago"
      />
      <MetricCard
        icon={Zap}
        label="Throughput"
        value="42.3"
        unit="FPS"
        trend={{ value: 5.2, isPositive: true }}
        timestamp="2s ago"
      />
    </div>
  );
}
