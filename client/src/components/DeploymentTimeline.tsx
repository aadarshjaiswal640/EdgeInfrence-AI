import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

interface DeploymentEvent {
  id: string;
  modelVersion: string;
  timestamp: string;
  status: 'success' | 'failed' | 'pending';
  devices: string[];
  message?: string;
}

interface DeploymentTimelineProps {
  events: DeploymentEvent[];
  onRollback?: (eventId: string) => void;
}

export default function DeploymentTimeline({ events, onRollback }: DeploymentTimelineProps) {
  const statusIcons = {
    success: <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />,
    failed: <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />,
    pending: <Clock className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
  };

  return (
    <Card className="p-6">
      <h3 className="text-xl font-semibold mb-6">Deployment History</h3>
      
      <div className="space-y-6">
        {events.map((event, idx) => (
          <div key={event.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted">
                {statusIcons[event.status]}
              </div>
              {idx < events.length - 1 && (
                <div className="w-0.5 flex-1 bg-border mt-2" style={{ minHeight: '2rem' }} />
              )}
            </div>

            <div className="flex-1 pb-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="text-sm font-semibold font-mono" data-testid={`deployment-${event.id}`}>
                    Model {event.modelVersion}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{event.timestamp}</p>
                </div>
                <Badge 
                  variant={event.status === 'success' ? 'default' : event.status === 'failed' ? 'destructive' : 'secondary'}
                  className="text-xs"
                >
                  {event.status}
                </Badge>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {event.devices.map((device) => (
                  <Badge key={device} variant="outline" className="text-xs font-mono">
                    {device}
                  </Badge>
                ))}
              </div>

              {event.message && (
                <p className="text-xs text-muted-foreground mb-3">{event.message}</p>
              )}

              {event.status === 'success' && onRollback && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRollback(event.id)}
                  data-testid={`button-rollback-${event.id}`}
                >
                  Rollback
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
