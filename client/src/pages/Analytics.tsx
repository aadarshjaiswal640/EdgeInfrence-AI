import { Card } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import MetricCard from "@/components/MetricCard";
import { TrendingUp, TrendingDown, Activity, Zap } from "lucide-react";

export default function Analytics() {
  const inferencesByHour = [
    { hour: '00:00', inferences: 245 },
    { hour: '04:00', inferences: 180 },
    { hour: '08:00', inferences: 420 },
    { hour: '12:00', inferences: 650 },
    { hour: '16:00', inferences: 580 },
    { hour: '20:00', inferences: 390 },
  ];

  const modelUsage = [
    { name: 'MobileNetV2 v2.1.0', value: 45, color: 'hsl(var(--chart-1))' },
    { name: 'MobileNetV2 v2.0.5', value: 30, color: 'hsl(var(--chart-2))' },
    { name: 'EfficientNet', value: 15, color: 'hsl(var(--chart-3))' },
    { name: 'Other', value: 10, color: 'hsl(var(--chart-4))' },
  ];

  const devicePerformance = [
    { device: 'edge-01', avgLatency: 23.4, throughput: 42.3 },
    { device: 'edge-02', avgLatency: 28.1, throughput: 38.5 },
    { device: 'edge-04', avgLatency: 19.7, throughput: 48.2 },
    { device: 'edge-05', avgLatency: 31.2, throughput: 35.1 },
    { device: 'edge-08', avgLatency: 25.8, throughput: 40.7 },
  ];

  const errorRates = [
    { date: 'Mon', errors: 12 },
    { date: 'Tue', errors: 8 },
    { date: 'Wed', errors: 15 },
    { date: 'Thu', errors: 6 },
    { date: 'Fri', errors: 10 },
    { date: 'Sat', errors: 4 },
    { date: 'Sun', errors: 7 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Analytics</h1>
        <p className="text-muted-foreground">Detailed insights into system performance and usage</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={Activity}
          label="Total Inferences"
          value="2.4M"
          trend={{ value: 18.2, isPositive: true }}
          timestamp="Last 30 days"
        />
        <MetricCard
          icon={Zap}
          label="Avg Throughput"
          value="41.2"
          unit="FPS"
          trend={{ value: 5.3, isPositive: true }}
          timestamp="Last 30 days"
        />
        <MetricCard
          icon={TrendingUp}
          label="Success Rate"
          value="99.4"
          unit="%"
          trend={{ value: 0.3, isPositive: true }}
          timestamp="Last 30 days"
        />
        <MetricCard
          icon={TrendingDown}
          label="Error Rate"
          value="0.6"
          unit="%"
          trend={{ value: 0.2, isPositive: false }}
          timestamp="Last 30 days"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Inferences by Time</h3>
          <div className="h-80" data-testid="chart-inferences-by-hour">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inferencesByHour}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="hour" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  label={{ value: 'Inferences', angle: -90, position: 'insideLeft', style: { fill: 'hsl(var(--muted-foreground))' } }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.375rem',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="inferences" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Model Usage Distribution</h3>
          <div className="h-80" data-testid="chart-model-usage">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={modelUsage}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {modelUsage.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.375rem',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Device Performance Comparison</h3>
          <div className="h-80" data-testid="chart-device-performance">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={devicePerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis 
                  dataKey="device" 
                  type="category" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  width={80}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.375rem',
                    fontSize: '12px'
                  }}
                />
                <Legend />
                <Bar dataKey="avgLatency" fill="hsl(var(--chart-2))" name="Avg Latency (ms)" radius={[0, 4, 4, 0]} />
                <Bar dataKey="throughput" fill="hsl(var(--chart-1))" name="Throughput (FPS)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Weekly Error Trends</h3>
          <div className="h-80" data-testid="chart-error-trends">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={errorRates}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  label={{ value: 'Errors', angle: -90, position: 'insideLeft', style: { fill: 'hsl(var(--muted-foreground))' } }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.375rem',
                    fontSize: '12px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="errors" 
                  stroke="hsl(var(--destructive))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--destructive))', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
