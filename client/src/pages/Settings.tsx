import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Save, RefreshCw } from "lucide-react";
import { useState } from "react";

export default function Settings() {
  const [autoSync, setAutoSync] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [telemetry, setTelemetry] = useState(false);

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Configure your Edge AI platform</p>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">General Settings</h2>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="platform-name">Platform Name</Label>
            <Input 
              id="platform-name" 
              defaultValue="Edge AI Platform" 
              data-testid="input-platform-name"
            />
            <p className="text-sm text-muted-foreground">The display name for your platform</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="api-endpoint">API Endpoint</Label>
            <Input 
              id="api-endpoint" 
              defaultValue="https://api.edge-ai.example.com" 
              data-testid="input-api-endpoint"
            />
            <p className="text-sm text-muted-foreground">Primary API endpoint for device communication</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sync-interval">Sync Interval</Label>
            <Select defaultValue="30">
              <SelectTrigger id="sync-interval" data-testid="select-sync-interval">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10 seconds</SelectItem>
                <SelectItem value="30">30 seconds</SelectItem>
                <SelectItem value="60">1 minute</SelectItem>
                <SelectItem value="300">5 minutes</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">How often to sync device status</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Model Settings</h2>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="default-model">Default Model</Label>
            <Select defaultValue="mobilenet-v2">
              <SelectTrigger id="default-model" data-testid="select-default-model">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mobilenet-v2">MobileNetV2 (Quantized) v2.1.0</SelectItem>
                <SelectItem value="mobilenet-v2-old">MobileNetV2 (Quantized) v2.0.5</SelectItem>
                <SelectItem value="efficientnet">EfficientNet-Lite v1.0.0</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">Default model for new deployments</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="inference-timeout">Inference Timeout</Label>
            <div className="flex gap-2">
              <Input 
                id="inference-timeout" 
                type="number" 
                defaultValue="5000" 
                data-testid="input-inference-timeout"
              />
              <span className="flex items-center text-sm text-muted-foreground whitespace-nowrap">ms</span>
            </div>
            <p className="text-sm text-muted-foreground">Maximum time to wait for inference response</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="batch-size">Batch Size</Label>
            <Input 
              id="batch-size" 
              type="number" 
              defaultValue="1" 
              min="1"
              max="32"
              data-testid="input-batch-size"
            />
            <p className="text-sm text-muted-foreground">Number of images to process in a batch</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">System Preferences</h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="auto-sync">Automatic Device Sync</Label>
              <p className="text-sm text-muted-foreground">Automatically sync device status at regular intervals</p>
            </div>
            <Switch 
              id="auto-sync" 
              checked={autoSync} 
              onCheckedChange={setAutoSync}
              data-testid="switch-auto-sync"
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="notifications">Enable Notifications</Label>
              <p className="text-sm text-muted-foreground">Receive alerts for deployment failures and device issues</p>
            </div>
            <Switch 
              id="notifications" 
              checked={notifications} 
              onCheckedChange={setNotifications}
              data-testid="switch-notifications"
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="telemetry">Usage Telemetry</Label>
              <p className="text-sm text-muted-foreground">Send anonymous usage data to help improve the platform</p>
            </div>
            <Switch 
              id="telemetry" 
              checked={telemetry} 
              onCheckedChange={setTelemetry}
              data-testid="switch-telemetry"
            />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Advanced</h2>
        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Database</Label>
            <Button variant="outline" data-testid="button-reset-database">
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset Database
            </Button>
            <p className="text-sm text-muted-foreground mt-2">Clear all inference logs and deployment history</p>
          </div>

          <Separator />

          <div>
            <Label className="mb-2 block">Export Configuration</Label>
            <Button variant="outline" data-testid="button-export-config">
              Export Settings
            </Button>
            <p className="text-sm text-muted-foreground mt-2">Download current configuration as JSON</p>
          </div>
        </div>
      </Card>

      <div className="flex justify-end gap-4">
        <Button variant="outline">Cancel</Button>
        <Button data-testid="button-save-settings">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
