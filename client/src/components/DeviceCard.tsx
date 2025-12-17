import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Cpu, Battery, Wifi } from "lucide-react";

interface DeviceCardProps {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'deploying';
  cpu: number;
  memory: number;
  powerStatus: 'charging' | 'battery' | 'plugged';
  lastSync: string;
  modelVersion?: string;
  onDeploy?: () => void;
}

export default function DeviceCard({ 
  id, 
  name, 
  status, 
  cpu, 
  memory, 
  powerStatus, 
  lastSync, 
  modelVersion,
  onDeploy 
}: DeviceCardProps) {
  const statusColors = {
    online: 'bg-green-500 dark:bg-green-400',
    offline: 'bg-gray-400 dark:bg-gray-500',
    deploying: 'bg-yellow-500 dark:bg-yellow-400'
  };

  const statusText = {
    online: 'Online',
    offline: 'Offline',
    deploying: 'Deploying'
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-semibold font-mono" data-testid={`device-${id}`}>{name}</h4>
            <div className={`w-2 h-2 rounded-full ${statusColors[status]} ${status === 'deploying' ? 'animate-pulse' : ''}`} />
          </div>
          <p className="text-xs text-muted-foreground">ID: {id}</p>
        </div>
        <Badge variant={status === 'online' ? 'default' : 'secondary'} className="text-xs">
          {statusText[status]}
        </Badge>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">CPU</span>
            </div>
            <span className="text-xs font-mono font-semibold" data-testid={`cpu-${id}`}>{cpu}%</span>
          </div>
          <Progress value={cpu} className="h-2" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <Wifi className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">Memory</span>
            </div>
            <span className="text-xs font-mono font-semibold" data-testid={`memory-${id}`}>{memory}%</span>
          </div>
          <Progress value={memory} className="h-2" />
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            <Battery className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">Power</span>
          </div>
          <span className="text-xs font-medium capitalize">{powerStatus}</span>
        </div>
      </div>

      {modelVersion && (
        <div className="mb-3 text-xs text-muted-foreground">
          Model: <span className="font-mono font-medium text-foreground">{modelVersion}</span>
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t">
        <span className="text-xs text-muted-foreground/70">Last sync: {lastSync}</span>
        <Button 
          size="sm" 
          variant="outline" 
          onClick={onDeploy}
          disabled={status === 'deploying'}
          data-testid={`button-deploy-${id}`}
        >
          {status === 'deploying' ? 'Deploying...' : 'Deploy'}
        </Button>
      </div>
    </Card>
  );
}
