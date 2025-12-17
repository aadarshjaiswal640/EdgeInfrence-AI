import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDeviceSchema, insertModelSchema, insertDeploymentSchema, insertInferenceLogSchema } from "@shared/schema";
import { runInference, getModelInfo } from "./inference";

export async function registerRoutes(app: Express): Promise<Server> {
  // Device routes
  app.get("/api/devices", async (req, res) => {
    try {
      const devices = await storage.getDevices();
      res.json(devices);
    } catch (error) {
      console.error("Error fetching devices:", error);
      res.status(500).json({ error: "Failed to fetch devices" });
    }
  });

  app.get("/api/devices/:id", async (req, res) => {
    try {
      const device = await storage.getDevice(parseInt(req.params.id));
      if (!device) {
        return res.status(404).json({ error: "Device not found" });
      }
      res.json(device);
    } catch (error) {
      console.error("Error fetching device:", error);
      res.status(500).json({ error: "Failed to fetch device" });
    }
  });

  app.post("/api/devices", async (req, res) => {
    try {
      const validatedData = insertDeviceSchema.parse(req.body);
      const device = await storage.createDevice(validatedData);
      res.status(201).json(device);
    } catch (error) {
      console.error("Error creating device:", error);
      res.status(400).json({ error: "Failed to create device" });
    }
  });

  app.patch("/api/devices/:id", async (req, res) => {
    try {
      const device = await storage.updateDevice(parseInt(req.params.id), req.body);
      if (!device) {
        return res.status(404).json({ error: "Device not found" });
      }
      res.json(device);
    } catch (error) {
      console.error("Error updating device:", error);
      res.status(500).json({ error: "Failed to update device" });
    }
  });

  app.delete("/api/devices/:id", async (req, res) => {
    try {
      const success = await storage.deleteDevice(parseInt(req.params.id));
      if (!success) {
        return res.status(404).json({ error: "Device not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting device:", error);
      res.status(500).json({ error: "Failed to delete device" });
    }
  });

  // Model routes
  app.get("/api/models", async (req, res) => {
    try {
      const models = await storage.getModels();
      res.json(models);
    } catch (error) {
      console.error("Error fetching models:", error);
      res.status(500).json({ error: "Failed to fetch models" });
    }
  });

  app.get("/api/models/:id", async (req, res) => {
    try {
      const model = await storage.getModel(parseInt(req.params.id));
      if (!model) {
        return res.status(404).json({ error: "Model not found" });
      }
      res.json(model);
    } catch (error) {
      console.error("Error fetching model:", error);
      res.status(500).json({ error: "Failed to fetch model" });
    }
  });

  app.post("/api/models", async (req, res) => {
    try {
      const validatedData = insertModelSchema.parse(req.body);
      const model = await storage.createModel(validatedData);
      res.status(201).json(model);
    } catch (error) {
      console.error("Error creating model:", error);
      res.status(400).json({ error: "Failed to create model" });
    }
  });

  app.patch("/api/models/:id", async (req, res) => {
    try {
      const model = await storage.updateModel(parseInt(req.params.id), req.body);
      if (!model) {
        return res.status(404).json({ error: "Model not found" });
      }
      res.json(model);
    } catch (error) {
      console.error("Error updating model:", error);
      res.status(500).json({ error: "Failed to update model" });
    }
  });

  app.delete("/api/models/:id", async (req, res) => {
    try {
      const success = await storage.deleteModel(parseInt(req.params.id));
      if (!success) {
        return res.status(404).json({ error: "Model not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting model:", error);
      res.status(500).json({ error: "Failed to delete model" });
    }
  });

  // Deployment routes
  app.get("/api/deployments", async (req, res) => {
    try {
      const deployments = await storage.getDeployments();
      res.json(deployments);
    } catch (error) {
      console.error("Error fetching deployments:", error);
      res.status(500).json({ error: "Failed to fetch deployments" });
    }
  });

  app.get("/api/deployments/:id", async (req, res) => {
    try {
      const deployment = await storage.getDeployment(parseInt(req.params.id));
      if (!deployment) {
        return res.status(404).json({ error: "Deployment not found" });
      }
      res.json(deployment);
    } catch (error) {
      console.error("Error fetching deployment:", error);
      res.status(500).json({ error: "Failed to fetch deployment" });
    }
  });

  app.post("/api/deployments", async (req, res) => {
    try {
      const validatedData = insertDeploymentSchema.parse(req.body);
      const deployment = await storage.createDeployment(validatedData);
      
      // Update device with new model version
      const model = await storage.getModel(validatedData.modelId);
      if (model) {
        await storage.updateDevice(validatedData.deviceId, {
          modelVersion: model.version,
          status: 'deploying'
        });
      }
      
      res.status(201).json(deployment);
    } catch (error) {
      console.error("Error creating deployment:", error);
      res.status(400).json({ error: "Failed to create deployment" });
    }
  });

  app.patch("/api/deployments/:id", async (req, res) => {
    try {
      const deployment = await storage.updateDeployment(parseInt(req.params.id), req.body);
      if (!deployment) {
        return res.status(404).json({ error: "Deployment not found" });
      }
      
      // If deployment succeeded, update device status
      if (req.body.status === 'success') {
        await storage.updateDevice(deployment.deviceId, { status: 'online' });
      } else if (req.body.status === 'failed') {
        await storage.updateDevice(deployment.deviceId, { status: 'offline' });
      }
      
      res.json(deployment);
    } catch (error) {
      console.error("Error updating deployment:", error);
      res.status(500).json({ error: "Failed to update deployment" });
    }
  });

  // Inference log routes
  app.get("/api/inference-logs", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const logs = await storage.getInferenceLogs(limit);
      res.json(logs);
    } catch (error) {
      console.error("Error fetching inference logs:", error);
      res.status(500).json({ error: "Failed to fetch inference logs" });
    }
  });

  app.get("/api/inference-logs/recent", async (req, res) => {
    try {
      const minutes = req.query.minutes ? parseInt(req.query.minutes as string) : 60;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;
      const logs = await storage.getRecentInferenceLogs(minutes, limit);
      res.json(logs);
    } catch (error) {
      console.error("Error fetching recent inference logs:", error);
      res.status(500).json({ error: "Failed to fetch recent inference logs" });
    }
  });

  app.post("/api/inference-logs", async (req, res) => {
    try {
      const validatedData = insertInferenceLogSchema.parse(req.body);
      const log = await storage.createInferenceLog(validatedData);
      res.status(201).json(log);
    } catch (error) {
      console.error("Error creating inference log:", error);
      res.status(400).json({ error: "Failed to create inference log" });
    }
  });

  // Analytics routes
  app.get("/api/analytics/metrics", async (req, res) => {
    try {
      const devices = await storage.getDevices();
      const recentLogs = await storage.getRecentInferenceLogs(60, 1000);
      
      const totalInferences = recentLogs.length;
      const avgLatency = recentLogs.length > 0
        ? recentLogs.reduce((sum, log) => sum + log.latency, 0) / recentLogs.length
        : 0;
      const activeDevices = devices.filter(d => d.status === 'online').length;
      const throughput = totalInferences > 0 ? (totalInferences / 60) : 0;
      
      res.json({
        totalInferences,
        avgLatency: Math.round(avgLatency * 10) / 10,
        activeDevices,
        throughput: Math.round(throughput * 10) / 10
      });
    } catch (error) {
      console.error("Error fetching analytics metrics:", error);
      res.status(500).json({ error: "Failed to fetch analytics metrics" });
    }
  });

  app.get("/api/analytics/latency-chart", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const logs = await storage.getInferenceLogs(limit);
      
      const chartData = logs.reverse().map((log, idx) => ({
        timestamp: `${idx}s`,
        latency: log.latency
      }));
      
      // Calculate percentiles
      const latencies = logs.map(l => l.latency).sort((a, b) => a - b);
      const p50 = latencies[Math.floor(latencies.length * 0.5)] || 0;
      const p95 = latencies[Math.floor(latencies.length * 0.95)] || 0;
      const p99 = latencies[Math.floor(latencies.length * 0.99)] || 0;
      
      res.json({
        data: chartData,
        p50: Math.round(p50 * 10) / 10,
        p95: Math.round(p95 * 10) / 10,
        p99: Math.round(p99 * 10) / 10
      });
    } catch (error) {
      console.error("Error fetching latency chart data:", error);
      res.status(500).json({ error: "Failed to fetch latency chart data" });
    }
  });

  // Inference endpoint
  app.post("/api/predict", async (req, res) => {
    try {
      const { imageData, modelVersion = 'v2.1.0', deviceId } = req.body;
      
      if (!imageData) {
        return res.status(400).json({ error: "Image data is required" });
      }
      
      // Run inference
      const result = await runInference(imageData, modelVersion);
      
      // Log the inference
      if (deviceId) {
        const device = await storage.getDeviceByDeviceId(deviceId);
        const models = await storage.getModels();
        const model = models.find(m => m.version === modelVersion);
        
        if (device && model) {
          await storage.createInferenceLog({
            deviceId: device.id,
            modelId: model.id,
            latency: result.latency,
            success: true,
            prediction: result.predictions[0].class,
            confidence: result.predictions[0].confidence
          });
        }
      }
      
      res.json(result);
    } catch (error) {
      console.error("Error during inference:", error);
      res.status(500).json({ error: "Inference failed" });
    }
  });

  app.get("/api/model-info/:version", async (req, res) => {
    try {
      const info = getModelInfo(req.params.version);
      res.json(info);
    } catch (error) {
      console.error("Error fetching model info:", error);
      res.status(500).json({ error: "Failed to fetch model info" });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);

  // Import and setup WebSocket after creating httpServer
  const { setupWebSocket } = await import("./websocket");
  setupWebSocket(httpServer);

  return httpServer;
}
