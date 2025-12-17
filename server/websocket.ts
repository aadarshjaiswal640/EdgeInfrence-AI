import { WebSocketServer, WebSocket } from 'ws';
import type { Server } from 'http';
import { storage } from './storage';

export function setupWebSocket(httpServer: Server) {
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
  
  console.log('WebSocket server initialized');

  wss.on('connection', (ws: WebSocket) => {
    console.log('Client connected to WebSocket');

    // Send initial data
    sendMetricsUpdate(ws);

    // Set up periodic updates every 2 seconds
    const metricsInterval = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        sendMetricsUpdate(ws);
      }
    }, 2000);

    // Set up device status updates every 3 seconds
    const devicesInterval = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        sendDevicesUpdate(ws);
      }
    }, 3000);

    ws.on('message', (message: string) => {
      try {
        const data = JSON.parse(message.toString());
        console.log('Received message:', data);
        
        // Handle client requests
        if (data.type === 'request_metrics') {
          sendMetricsUpdate(ws);
        } else if (data.type === 'request_devices') {
          sendDevicesUpdate(ws);
        }
      } catch (error) {
        console.error('Error processing WebSocket message:', error);
      }
    });

    ws.on('close', () => {
      console.log('Client disconnected from WebSocket');
      clearInterval(metricsInterval);
      clearInterval(devicesInterval);
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });
  });

  return wss;
}

async function sendMetricsUpdate(ws: WebSocket) {
  try {
    const devices = await storage.getDevices();
    const recentLogs = await storage.getRecentInferenceLogs(5, 100);
    
    const totalInferences = recentLogs.length;
    const avgLatency = recentLogs.length > 0
      ? recentLogs.reduce((sum: number, log) => sum + log.latency, 0) / recentLogs.length
      : 0;
    const activeDevices = devices.filter(d => d.status === 'online').length;
    const throughput = totalInferences > 0 ? (totalInferences / 5 * 60) : 0;
    
    // Get latest latency data points
    const latencyData = recentLogs.slice(-50).reverse().map((log, idx) => ({
      timestamp: `${idx}s`,
      latency: log.latency
    }));

    ws.send(JSON.stringify({
      type: 'metrics_update',
      data: {
        totalInferences,
        avgLatency: Math.round(avgLatency * 10) / 10,
        activeDevices,
        throughput: Math.round(throughput * 10) / 10,
        latencyData
      },
      timestamp: new Date().toISOString()
    }));
  } catch (error) {
    console.error('Error sending metrics update:', error);
  }
}

async function sendDevicesUpdate(ws: WebSocket) {
  try {
    const devices = await storage.getDevices();
    
    // Simulate minor CPU and memory fluctuations for online devices
    const devicesWithUpdates = devices.map(device => {
      if (device.status === 'online') {
        return {
          ...device,
          cpu: Math.max(0, Math.min(100, device.cpu + (Math.random() - 0.5) * 5)),
          memory: Math.max(0, Math.min(100, device.memory + (Math.random() - 0.5) * 3)),
        };
      }
      return device;
    });

    ws.send(JSON.stringify({
      type: 'devices_update',
      data: devicesWithUpdates,
      timestamp: new Date().toISOString()
    }));
  } catch (error) {
    console.error('Error sending devices update:', error);
  }
}
