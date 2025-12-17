import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import MetricCard from "@/components/MetricCard";
import LatencyChart from "@/components/LatencyChart";
import DeviceCard from "@/components/DeviceCard";
import ModelComparisonPanel from "@/components/ModelComparisonPanel";
import ImageUploadPanel from "@/components/ImageUploadPanel";
import DeploymentTimeline from "@/components/DeploymentTimeline";
import { Activity, Clock, Cpu, Zap } from "lucide-react";
import { useWebSocket } from "@/hooks/useWebSocket";

export default function Dashboard() {
  const [metrics, setMetrics] = useState({
    totalInferences: 0,
    avgLatency: 0,
    activeDevices: 0,
    throughput: 0,
  });
  const [latencyData, setLatencyData] = useState<Array<{ timestamp: string; latency: number }>>([]);

  const { lastMessage } = useWebSocket('/ws');

  const { data: devices = [] } = useQuery({
    queryKey: ['/api/devices'],
  });

  const { data: deployments = [] } = useQuery({
    queryKey: ['/api/deployments'],
  });

  const { data: models = [] } = useQuery({
    queryKey: ['/api/models'],
  });

  useEffect(() => {
    if (lastMessage && lastMessage.type === 'metrics_update') {
      setMetrics({
        totalInferences: lastMessage.data.totalInferences || 0,
        avgLatency: lastMessage.data.avgLatency || 0,
        activeDevices: lastMessage.data.activeDevices || 0,
        throughput: lastMessage.data.throughput || 0,
      });
      
      if (lastMessage.data.latencyData) {
        setLatencyData(lastMessage.data.latencyData);
      }
    }
  }, [lastMessage]);

  const originalModel = models.find(m => m.type === 'Original');
  const quantizedModel = models.find(m => m.type === 'Quantized' && m.status === 'active');

  const formatDeployments = deployments.slice(0, 3).map((dep: any) => {
    const device = devices.find((d: any) => d.id === dep.deviceId);
    const model = models.find((m: any) => m.id === dep.modelId);
    
    return {
      id: dep.id.toString(),
      modelVersion: model?.version || 'Unknown',
      timestamp: new Date(dep.deployedAt).toLocaleString(),
      status: dep.status as 'success' | 'failed' | 'pending',
      devices: device ? [device.deviceId] : [],
      message: dep.message || 'Deployment in progress'
    };
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Monitor edge device performance and model deployments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={Activity}
          label="Total Inferences"
          value={metrics.totalInferences.toLocaleString()}
          trend={{ value: 12.5, isPositive: true }}
          timestamp="Live"
        />
        <MetricCard
          icon={Clock}
          label="Avg Latency"
          value={metrics.avgLatency.toFixed(1)}
          unit="ms"
          trend={{ value: 8.3, isPositive: false }}
          timestamp="Live"
        />
        <MetricCard
          icon={Cpu}
          label="Active Devices"
          value={metrics.activeDevices}
          timestamp="Live"
        />
        <MetricCard
          icon={Zap}
          label="Throughput"
          value={metrics.throughput.toFixed(1)}
          unit="FPS"
          trend={{ value: 5.2, isPositive: true }}
          timestamp="Live"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LatencyChart 
          data={latencyData.length > 0 ? latencyData : [{ timestamp: '0s', latency: 0 }]}
          p50={23.4}
          p95={38.7}
          p99={45.2}
        />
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
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Edge Devices</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.slice(0, 6).map((device: any) => (
            <DeviceCard
              key={device.id}
              id={device.deviceId}
              name={device.name}
              status={device.status}
              cpu={Math.round(device.cpu)}
              memory={Math.round(device.memory)}
              powerStatus={device.powerStatus}
              lastSync={new Date(device.lastSync).toLocaleString()}
              modelVersion={device.modelVersion}
              onDeploy={() => console.log('Deploy to', device.id)}
            />
          ))}
        </div>
      </div>

      <ImageUploadPanel />

      {formatDeployments.length > 0 && (
        <DeploymentTimeline 
          events={formatDeployments}
          onRollback={(id) => console.log('Rollback to:', id)}
        />
      )}
    </div>
  );
}
