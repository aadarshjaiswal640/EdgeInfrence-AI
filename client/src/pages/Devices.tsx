import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Device } from "@shared/schema";
import DeviceCard from "@/components/DeviceCard";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";

export default function Devices() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "online" | "offline" | "deploying">("all");

  const { data: allDevices = [], isLoading } = useQuery<Device[]>({
    queryKey: ['/api/devices'],
  });

  const filteredDevices = allDevices.filter((device) => {
    const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         device.deviceId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === "all" || device.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const statusCounts = {
    all: allDevices.length,
    online: allDevices.filter((d) => d.status === 'online').length,
    offline: allDevices.filter((d) => d.status === 'offline').length,
    deploying: allDevices.filter((d) => d.status === 'deploying').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Edge Devices</h1>
          <p className="text-muted-foreground">Manage and monitor your edge device fleet</p>
        </div>
      </div>

      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search devices by name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-devices"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <div className="flex gap-2">
              <Badge 
                variant={filterStatus === "all" ? "default" : "outline"}
                className="cursor-pointer hover-elevate"
                onClick={() => setFilterStatus("all")}
                data-testid="filter-all"
              >
                All ({statusCounts.all})
              </Badge>
              <Badge 
                variant={filterStatus === "online" ? "default" : "outline"}
                className="cursor-pointer hover-elevate"
                onClick={() => setFilterStatus("online")}
                data-testid="filter-online"
              >
                Online ({statusCounts.online})
              </Badge>
              <Badge 
                variant={filterStatus === "offline" ? "default" : "outline"}
                className="cursor-pointer hover-elevate"
                onClick={() => setFilterStatus("offline")}
                data-testid="filter-offline"
              >
                Offline ({statusCounts.offline})
              </Badge>
              <Badge 
                variant={filterStatus === "deploying" ? "default" : "outline"}
                className="cursor-pointer hover-elevate"
                onClick={() => setFilterStatus("deploying")}
                data-testid="filter-deploying"
              >
                Deploying ({statusCounts.deploying})
              </Badge>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading devices...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDevices.map((device: any) => (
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
        )}

        {!isLoading && filteredDevices.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No devices found matching your criteria</p>
          </div>
        )}
      </Card>
    </div>
  );
}
