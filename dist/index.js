var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server/storage.ts
var MemStorage, storage;
var init_storage = __esm({
  "server/storage.ts"() {
    "use strict";
    MemStorage = class {
      users = /* @__PURE__ */ new Map();
      devices = /* @__PURE__ */ new Map();
      models = /* @__PURE__ */ new Map();
      deployments = /* @__PURE__ */ new Map();
      inferenceLogs = /* @__PURE__ */ new Map();
      nextUserId = 1;
      nextDeviceId = 1;
      nextModelId = 1;
      nextDeploymentId = 1;
      nextInferenceLogId = 1;
      constructor() {
        this.seedData();
      }
      seedData() {
        const deviceData = [
          { deviceId: "edge-01", name: "Edge Device 01", status: "online", cpu: 45, memory: 62, powerStatus: "plugged", modelVersion: "v2.1.0" },
          { deviceId: "edge-02", name: "Edge Device 02", status: "online", cpu: 78, memory: 85, powerStatus: "battery", modelVersion: "v2.1.0" },
          { deviceId: "edge-03", name: "Edge Device 03", status: "offline", cpu: 0, memory: 0, powerStatus: "charging", modelVersion: "v1.9.2" },
          { deviceId: "edge-04", name: "Edge Device 04", status: "online", cpu: 32, memory: 54, powerStatus: "plugged", modelVersion: "v2.1.0" },
          { deviceId: "edge-05", name: "Edge Device 05", status: "online", cpu: 67, memory: 71, powerStatus: "battery", modelVersion: "v2.1.0" },
          { deviceId: "edge-06", name: "Edge Device 06", status: "online", cpu: 28, memory: 41, powerStatus: "plugged", modelVersion: "v2.1.0" },
          { deviceId: "edge-07", name: "Edge Device 07", status: "offline", cpu: 0, memory: 0, powerStatus: "battery", modelVersion: "v2.0.5" },
          { deviceId: "edge-08", name: "Edge Device 08", status: "online", cpu: 55, memory: 68, powerStatus: "plugged", modelVersion: "v2.1.0" }
        ];
        deviceData.forEach((device) => {
          const id = this.nextDeviceId++;
          this.devices.set(id, {
            id,
            ...device,
            lastSync: /* @__PURE__ */ new Date(),
            createdAt: /* @__PURE__ */ new Date()
          });
        });
        const modelData = [
          {
            name: "MobileNetV2",
            version: "v2.1.0",
            type: "Original",
            size: 14.2,
            accuracy: 92.8,
            status: "active",
            filePath: "/models/mobilenet_v2_original.tflite"
          },
          {
            name: "MobileNetV2 (Quantized)",
            version: "v2.1.0",
            type: "Quantized",
            size: 3.6,
            accuracy: 91.2,
            status: "active",
            filePath: "/models/mobilenet_v2_quantized.tflite"
          },
          {
            name: "EfficientNet-Lite",
            version: "v1.0.0",
            type: "Quantized",
            size: 4.8,
            accuracy: 89.5,
            status: "inactive",
            filePath: "/models/efficientnet_lite.tflite"
          },
          {
            name: "MobileNetV2",
            version: "v2.0.5",
            type: "Quantized",
            size: 3.5,
            accuracy: 90.8,
            status: "deprecated",
            filePath: "/models/mobilenet_v2_quantized_old.tflite"
          }
        ];
        modelData.forEach((model) => {
          const id = this.nextModelId++;
          const now2 = /* @__PURE__ */ new Date();
          this.models.set(id, {
            id,
            ...model,
            createdAt: now2,
            updatedAt: now2
          });
        });
        const now = Date.now();
        for (let i = 0; i < 50; i++) {
          const id = this.nextInferenceLogId++;
          const deviceId = Math.floor(Math.random() * 8) + 1;
          const modelId = Math.floor(Math.random() * 2) + 1;
          this.inferenceLogs.set(id, {
            id,
            deviceId,
            modelId,
            latency: Math.random() * 50 + 10,
            success: Math.random() > 0.05,
            prediction: "cat",
            confidence: Math.random() * 0.3 + 0.7,
            createdAt: new Date(now - Math.random() * 36e5)
          });
        }
      }
      // User methods
      async getUser(id) {
        return this.users.get(id);
      }
      async getUserByUsername(username) {
        return Array.from(this.users.values()).find((u) => u.username === username);
      }
      async createUser(insertUser) {
        const id = `user-${this.nextUserId++}`;
        const user = { id, ...insertUser };
        this.users.set(id, user);
        return user;
      }
      // Device methods
      async getDevices() {
        return Array.from(this.devices.values()).sort((a, b) => a.deviceId.localeCompare(b.deviceId));
      }
      async getDevice(id) {
        return this.devices.get(id);
      }
      async getDeviceByDeviceId(deviceId) {
        return Array.from(this.devices.values()).find((d) => d.deviceId === deviceId);
      }
      async createDevice(device) {
        const id = this.nextDeviceId++;
        const newDevice = {
          id,
          ...device,
          lastSync: device.lastSync || /* @__PURE__ */ new Date(),
          createdAt: /* @__PURE__ */ new Date()
        };
        this.devices.set(id, newDevice);
        return newDevice;
      }
      async updateDevice(id, device) {
        const existing = this.devices.get(id);
        if (!existing) return void 0;
        const updated = {
          ...existing,
          ...device,
          lastSync: /* @__PURE__ */ new Date()
        };
        this.devices.set(id, updated);
        return updated;
      }
      async deleteDevice(id) {
        return this.devices.delete(id);
      }
      // Model methods
      async getModels() {
        return Array.from(this.models.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      }
      async getModel(id) {
        return this.models.get(id);
      }
      async createModel(model) {
        const id = this.nextModelId++;
        const now = /* @__PURE__ */ new Date();
        const newModel = {
          id,
          ...model,
          createdAt: now,
          updatedAt: now
        };
        this.models.set(id, newModel);
        return newModel;
      }
      async updateModel(id, model) {
        const existing = this.models.get(id);
        if (!existing) return void 0;
        const updated = {
          ...existing,
          ...model,
          updatedAt: /* @__PURE__ */ new Date()
        };
        this.models.set(id, updated);
        return updated;
      }
      async deleteModel(id) {
        return this.models.delete(id);
      }
      // Deployment methods
      async getDeployments() {
        return Array.from(this.deployments.values()).sort((a, b) => b.deployedAt.getTime() - a.deployedAt.getTime());
      }
      async getDeployment(id) {
        return this.deployments.get(id);
      }
      async getDeploymentsByDevice(deviceId) {
        return Array.from(this.deployments.values()).filter((d) => d.deviceId === deviceId).sort((a, b) => b.deployedAt.getTime() - a.deployedAt.getTime());
      }
      async getDeploymentsByModel(modelId) {
        return Array.from(this.deployments.values()).filter((d) => d.modelId === modelId).sort((a, b) => b.deployedAt.getTime() - a.deployedAt.getTime());
      }
      async createDeployment(deployment) {
        const id = this.nextDeploymentId++;
        const newDeployment = {
          id,
          ...deployment,
          deployedAt: /* @__PURE__ */ new Date()
        };
        this.deployments.set(id, newDeployment);
        return newDeployment;
      }
      async updateDeployment(id, deployment) {
        const existing = this.deployments.get(id);
        if (!existing) return void 0;
        const updated = {
          ...existing,
          ...deployment
        };
        this.deployments.set(id, updated);
        return updated;
      }
      // Inference Log methods
      async getInferenceLogs(limit = 50) {
        return Array.from(this.inferenceLogs.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, limit);
      }
      async getRecentInferenceLogs(minutes, limit = 100) {
        const cutoffTime = new Date(Date.now() - minutes * 60 * 1e3);
        return Array.from(this.inferenceLogs.values()).filter((log2) => log2.createdAt >= cutoffTime).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, limit);
      }
      async createInferenceLog(log2) {
        const id = this.nextInferenceLogId++;
        const newLog = {
          id,
          ...log2,
          createdAt: /* @__PURE__ */ new Date()
        };
        this.inferenceLogs.set(id, newLog);
        return newLog;
      }
      async getInferenceStatsByDevice(deviceId, hours) {
        const cutoffTime = new Date(Date.now() - hours * 60 * 60 * 1e3);
        const logs = Array.from(this.inferenceLogs.values()).filter((log2) => log2.deviceId === deviceId && log2.createdAt >= cutoffTime);
        return {
          totalInferences: logs.length,
          avgLatency: logs.length > 0 ? logs.reduce((sum, log2) => sum + log2.latency, 0) / logs.length : 0,
          successRate: logs.length > 0 ? logs.filter((log2) => log2.success).length / logs.length : 1
        };
      }
    };
    storage = new MemStorage();
  }
});

// server/websocket.ts
var websocket_exports = {};
__export(websocket_exports, {
  setupWebSocket: () => setupWebSocket
});
import { WebSocketServer, WebSocket } from "ws";
function setupWebSocket(httpServer) {
  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });
  console.log("WebSocket server initialized");
  wss.on("connection", (ws) => {
    console.log("Client connected to WebSocket");
    sendMetricsUpdate(ws);
    const metricsInterval = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        sendMetricsUpdate(ws);
      }
    }, 2e3);
    const devicesInterval = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        sendDevicesUpdate(ws);
      }
    }, 3e3);
    ws.on("message", (message) => {
      try {
        const data = JSON.parse(message.toString());
        console.log("Received message:", data);
        if (data.type === "request_metrics") {
          sendMetricsUpdate(ws);
        } else if (data.type === "request_devices") {
          sendDevicesUpdate(ws);
        }
      } catch (error) {
        console.error("Error processing WebSocket message:", error);
      }
    });
    ws.on("close", () => {
      console.log("Client disconnected from WebSocket");
      clearInterval(metricsInterval);
      clearInterval(devicesInterval);
    });
    ws.on("error", (error) => {
      console.error("WebSocket error:", error);
    });
  });
  return wss;
}
async function sendMetricsUpdate(ws) {
  try {
    const devices = await storage.getDevices();
    const recentLogs = await storage.getRecentInferenceLogs(5, 100);
    const totalInferences = recentLogs.length;
    const avgLatency = recentLogs.length > 0 ? recentLogs.reduce((sum, log2) => sum + log2.latency, 0) / recentLogs.length : 0;
    const activeDevices = devices.filter((d) => d.status === "online").length;
    const throughput = totalInferences > 0 ? totalInferences / 5 * 60 : 0;
    const latencyData = recentLogs.slice(-50).reverse().map((log2, idx) => ({
      timestamp: `${idx}s`,
      latency: log2.latency
    }));
    ws.send(JSON.stringify({
      type: "metrics_update",
      data: {
        totalInferences,
        avgLatency: Math.round(avgLatency * 10) / 10,
        activeDevices,
        throughput: Math.round(throughput * 10) / 10,
        latencyData
      },
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }));
  } catch (error) {
    console.error("Error sending metrics update:", error);
  }
}
async function sendDevicesUpdate(ws) {
  try {
    const devices = await storage.getDevices();
    const devicesWithUpdates = devices.map((device) => {
      if (device.status === "online") {
        return {
          ...device,
          cpu: Math.max(0, Math.min(100, device.cpu + (Math.random() - 0.5) * 5)),
          memory: Math.max(0, Math.min(100, device.memory + (Math.random() - 0.5) * 3))
        };
      }
      return device;
    });
    ws.send(JSON.stringify({
      type: "devices_update",
      data: devicesWithUpdates,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }));
  } catch (error) {
    console.error("Error sending devices update:", error);
  }
}
var init_websocket = __esm({
  "server/websocket.ts"() {
    "use strict";
    init_storage();
  }
});

// server/index.ts
import express2 from "express";

// server/routes.ts
init_storage();
import { createServer } from "http";

// shared/schema.ts
import { z } from "zod";
var insertUserSchema = z.object({
  username: z.string(),
  password: z.string()
});
var insertDeviceSchema = z.object({
  deviceId: z.string(),
  name: z.string(),
  status: z.string().default("offline"),
  cpu: z.number().default(0),
  memory: z.number().default(0),
  powerStatus: z.string().default("battery"),
  lastSync: z.date().optional(),
  modelVersion: z.string().optional().nullable()
});
var insertModelSchema = z.object({
  name: z.string(),
  version: z.string(),
  type: z.string(),
  size: z.number(),
  accuracy: z.number(),
  status: z.string().default("active"),
  filePath: z.string().optional().nullable()
});
var insertDeploymentSchema = z.object({
  modelId: z.number(),
  deviceId: z.number(),
  status: z.string().default("pending"),
  message: z.string().optional().nullable()
});
var insertInferenceLogSchema = z.object({
  deviceId: z.number(),
  modelId: z.number(),
  latency: z.number(),
  success: z.boolean().default(true),
  prediction: z.string().optional().nullable(),
  confidence: z.number().optional().nullable()
});

// server/inference.ts
var imagenetClasses = [
  "Golden Retriever",
  "Labrador Retriever",
  "German Shepherd",
  "Bulldog",
  "Beagle",
  "Poodle",
  "Rottweiler",
  "Yorkshire Terrier",
  "Boxer",
  "Dachshund",
  "Siamese Cat",
  "Persian Cat",
  "Maine Coon",
  "Tabby Cat",
  "Ragdoll",
  "Robin",
  "Blue Jay",
  "Cardinal",
  "Sparrow",
  "Eagle",
  "Rose",
  "Sunflower",
  "Tulip",
  "Daisy",
  "Orchid",
  "Oak Tree",
  "Pine Tree",
  "Maple Tree",
  "Palm Tree",
  "Birch Tree",
  "Sports Car",
  "Sedan",
  "SUV",
  "Truck",
  "Motorcycle",
  "Laptop",
  "Smartphone",
  "Tablet",
  "Desktop Computer",
  "Smartwatch",
  "Pizza",
  "Hamburger",
  "Sushi",
  "Pasta",
  "Salad",
  "Chair",
  "Table",
  "Couch",
  "Bed",
  "Desk"
];
function getRandomClasses(count = 5) {
  const shuffled = [...imagenetClasses].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}
function generateConfidences(count) {
  const confidences = [];
  let remaining = 0.95;
  for (let i = 0; i < count; i++) {
    if (i === 0) {
      confidences.push(0.6 + Math.random() * 0.35);
    } else if (i === 1) {
      confidences.push(confidences[0] * (0.3 + Math.random() * 0.4));
    } else {
      confidences.push(confidences[i - 1] * (0.4 + Math.random() * 0.4));
    }
  }
  return confidences.sort((a, b) => b - a);
}
async function runInference(imageData, modelVersion = "v2.1.0") {
  const isQuantized = modelVersion.includes("Quantized") || parseFloat(modelVersion.slice(1)) >= 2;
  const baseLatency = isQuantized ? 18 : 45;
  const variance = isQuantized ? 8 : 15;
  const latency = baseLatency + (Math.random() - 0.5) * variance;
  await new Promise((resolve) => setTimeout(resolve, latency));
  const classes = getRandomClasses(5);
  const confidences = generateConfidences(5);
  const predictions = classes.map((className, idx) => ({
    class: className,
    confidence: Math.round(confidences[idx] * 1e3) / 1e3
  }));
  return {
    predictions,
    latency: Math.round(latency * 10) / 10,
    modelVersion
  };
}
function getModelInfo(modelVersion) {
  const models = {
    "v2.1.0": {
      name: "MobileNetV2 (Quantized)",
      size: 3.6,
      accuracy: 91.2,
      type: "Quantized",
      avgLatency: 18.7
    },
    "v2.0.5": {
      name: "MobileNetV2 (Quantized)",
      size: 3.5,
      accuracy: 90.8,
      type: "Quantized",
      avgLatency: 19.2
    },
    "v1.9.2": {
      name: "MobileNetV2",
      size: 14.2,
      accuracy: 92.8,
      type: "Original",
      avgLatency: 45.3
    }
  };
  return models[modelVersion] || models["v2.1.0"];
}

// server/routes.ts
async function registerRoutes(app2) {
  app2.get("/api/devices", async (req, res) => {
    try {
      const devices = await storage.getDevices();
      res.json(devices);
    } catch (error) {
      console.error("Error fetching devices:", error);
      res.status(500).json({ error: "Failed to fetch devices" });
    }
  });
  app2.get("/api/devices/:id", async (req, res) => {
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
  app2.post("/api/devices", async (req, res) => {
    try {
      const validatedData = insertDeviceSchema.parse(req.body);
      const device = await storage.createDevice(validatedData);
      res.status(201).json(device);
    } catch (error) {
      console.error("Error creating device:", error);
      res.status(400).json({ error: "Failed to create device" });
    }
  });
  app2.patch("/api/devices/:id", async (req, res) => {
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
  app2.delete("/api/devices/:id", async (req, res) => {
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
  app2.get("/api/models", async (req, res) => {
    try {
      const models = await storage.getModels();
      res.json(models);
    } catch (error) {
      console.error("Error fetching models:", error);
      res.status(500).json({ error: "Failed to fetch models" });
    }
  });
  app2.get("/api/models/:id", async (req, res) => {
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
  app2.post("/api/models", async (req, res) => {
    try {
      const validatedData = insertModelSchema.parse(req.body);
      const model = await storage.createModel(validatedData);
      res.status(201).json(model);
    } catch (error) {
      console.error("Error creating model:", error);
      res.status(400).json({ error: "Failed to create model" });
    }
  });
  app2.patch("/api/models/:id", async (req, res) => {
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
  app2.delete("/api/models/:id", async (req, res) => {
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
  app2.get("/api/deployments", async (req, res) => {
    try {
      const deployments = await storage.getDeployments();
      res.json(deployments);
    } catch (error) {
      console.error("Error fetching deployments:", error);
      res.status(500).json({ error: "Failed to fetch deployments" });
    }
  });
  app2.get("/api/deployments/:id", async (req, res) => {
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
  app2.post("/api/deployments", async (req, res) => {
    try {
      const validatedData = insertDeploymentSchema.parse(req.body);
      const deployment = await storage.createDeployment(validatedData);
      const model = await storage.getModel(validatedData.modelId);
      if (model) {
        await storage.updateDevice(validatedData.deviceId, {
          modelVersion: model.version,
          status: "deploying"
        });
      }
      res.status(201).json(deployment);
    } catch (error) {
      console.error("Error creating deployment:", error);
      res.status(400).json({ error: "Failed to create deployment" });
    }
  });
  app2.patch("/api/deployments/:id", async (req, res) => {
    try {
      const deployment = await storage.updateDeployment(parseInt(req.params.id), req.body);
      if (!deployment) {
        return res.status(404).json({ error: "Deployment not found" });
      }
      if (req.body.status === "success") {
        await storage.updateDevice(deployment.deviceId, { status: "online" });
      } else if (req.body.status === "failed") {
        await storage.updateDevice(deployment.deviceId, { status: "offline" });
      }
      res.json(deployment);
    } catch (error) {
      console.error("Error updating deployment:", error);
      res.status(500).json({ error: "Failed to update deployment" });
    }
  });
  app2.get("/api/inference-logs", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit) : 50;
      const logs = await storage.getInferenceLogs(limit);
      res.json(logs);
    } catch (error) {
      console.error("Error fetching inference logs:", error);
      res.status(500).json({ error: "Failed to fetch inference logs" });
    }
  });
  app2.get("/api/inference-logs/recent", async (req, res) => {
    try {
      const minutes = req.query.minutes ? parseInt(req.query.minutes) : 60;
      const limit = req.query.limit ? parseInt(req.query.limit) : 100;
      const logs = await storage.getRecentInferenceLogs(minutes, limit);
      res.json(logs);
    } catch (error) {
      console.error("Error fetching recent inference logs:", error);
      res.status(500).json({ error: "Failed to fetch recent inference logs" });
    }
  });
  app2.post("/api/inference-logs", async (req, res) => {
    try {
      const validatedData = insertInferenceLogSchema.parse(req.body);
      const log2 = await storage.createInferenceLog(validatedData);
      res.status(201).json(log2);
    } catch (error) {
      console.error("Error creating inference log:", error);
      res.status(400).json({ error: "Failed to create inference log" });
    }
  });
  app2.get("/api/analytics/metrics", async (req, res) => {
    try {
      const devices = await storage.getDevices();
      const recentLogs = await storage.getRecentInferenceLogs(60, 1e3);
      const totalInferences = recentLogs.length;
      const avgLatency = recentLogs.length > 0 ? recentLogs.reduce((sum, log2) => sum + log2.latency, 0) / recentLogs.length : 0;
      const activeDevices = devices.filter((d) => d.status === "online").length;
      const throughput = totalInferences > 0 ? totalInferences / 60 : 0;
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
  app2.get("/api/analytics/latency-chart", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit) : 50;
      const logs = await storage.getInferenceLogs(limit);
      const chartData = logs.reverse().map((log2, idx) => ({
        timestamp: `${idx}s`,
        latency: log2.latency
      }));
      const latencies = logs.map((l) => l.latency).sort((a, b) => a - b);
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
  app2.post("/api/predict", async (req, res) => {
    try {
      const { imageData, modelVersion = "v2.1.0", deviceId } = req.body;
      if (!imageData) {
        return res.status(400).json({ error: "Image data is required" });
      }
      const result = await runInference(imageData, modelVersion);
      if (deviceId) {
        const device = await storage.getDeviceByDeviceId(deviceId);
        const models = await storage.getModels();
        const model = models.find((m) => m.version === modelVersion);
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
  app2.get("/api/model-info/:version", async (req, res) => {
    try {
      const info = getModelInfo(req.params.version);
      res.json(info);
    } catch (error) {
      console.error("Error fetching model info:", error);
      res.status(500).json({ error: "Failed to fetch model info" });
    }
  });
  app2.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  });
  const httpServer = createServer(app2);
  const { setupWebSocket: setupWebSocket2 } = await Promise.resolve().then(() => (init_websocket(), websocket_exports));
  setupWebSocket2(httpServer);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      ),
      await import("@replit/vite-plugin-dev-banner").then(
        (m) => m.devBanner()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
