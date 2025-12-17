import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface DataPoint {
  timestamp: string;
  latency: number;
}

interface LatencyChartProps {
  data: DataPoint[];
  p50?: number;
  p95?: number;
  p99?: number;
}

export default function LatencyChart({ data, p50, p95, p99 }: LatencyChartProps) {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">Real-Time Inference Latency</h3>
        <div className="flex items-center gap-6 text-sm">
          {p50 && (
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-1" />
              <span className="text-muted-foreground">P50: <span className="font-mono font-medium text-foreground">{p50}ms</span></span>
            </div>
          )}
          {p95 && (
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-2" />
              <span className="text-muted-foreground">P95: <span className="font-mono font-medium text-foreground">{p95}ms</span></span>
            </div>
          )}
          {p99 && (
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-3" />
              <span className="text-muted-foreground">P99: <span className="font-mono font-medium text-foreground">{p99}ms</span></span>
            </div>
          )}
        </div>
      </div>

      <div className="h-80" data-testid="chart-latency">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="timestamp" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              label={{ value: 'Latency (ms)', angle: -90, position: 'insideLeft', style: { fill: 'hsl(var(--muted-foreground))' } }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--popover))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '0.375rem',
                fontSize: '12px'
              }}
              formatter={(value: number) => [`${value}ms`, 'Latency']}
            />
            <Area 
              type="monotone" 
              dataKey="latency" 
              stroke="hsl(var(--chart-1))" 
              strokeWidth={2}
              fill="url(#colorLatency)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
