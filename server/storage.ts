import { 
  type User, 
  type InsertUser,
  type Device,
  type InsertDevice,
  type Model,
  type InsertModel,
  type Deployment,
  type InsertDeployment,
  type InferenceLog,
  type InsertInferenceLog
} from "@shared/schema";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Device methods
  getDevices(): Promise<Device[]>;
  getDevice(id: number): Promise<Device | undefined>;
  getDeviceByDeviceId(deviceId: string): Promise<Device | undefined>;
  createDevice(device: InsertDevice): Promise<Device>;
  updateDevice(id: number, device: Partial<InsertDevice>): Promise<Device | undefined>;
  deleteDevice(id: number): Promise<boolean>;

  // Model methods
  getModels(): Promise<Model[]>;
  getModel(id: number): Promise<Model | undefined>;
  createModel(model: InsertModel): Promise<Model>;
  updateModel(id: number, model: Partial<InsertModel>): Promise<Model | undefined>;
  deleteModel(id: number): Promise<boolean>;

  // Deployment methods
  getDeployments(): Promise<Deployment[]>;
  getDeployment(id: number): Promise<Deployment | undefined>;
  getDeploymentsByDevice(deviceId: number): Promise<Deployment[]>;
  getDeploymentsByModel(modelId: number): Promise<Deployment[]>;
  createDeployment(deployment: InsertDeployment): Promise<Deployment>;
  updateDeployment(id: number, deployment: Partial<InsertDeployment>): Promise<Deployment | undefined>;

  // Inference Log methods
  getInferenceLogs(limit?: number): Promise<InferenceLog[]>;
  getRecentInferenceLogs(minutes: number, limit?: number): Promise<InferenceLog[]>;
  createInferenceLog(log: InsertInferenceLog): Promise<InferenceLog>;
  getInferenceStatsByDevice(deviceId: number, hours: number): Promise<any>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private devices: Map<number, Device> = new Map();
  private models: Map<number, Model> = new Map();
  private deployments: Map<number, Deployment> = new Map();
  private inferenceLogs: Map<number, InferenceLog> = new Map();
  
  private nextUserId = 1;
  private nextDeviceId = 1;
  private nextModelId = 1;
  private nextDeploymentId = 1;
  private nextInferenceLogId = 1;

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed devices
    const deviceData = [
      { deviceId: 'edge-01', name: 'Edge Device 01', status: 'online', cpu: 45, memory: 62, powerStatus: 'plugged', modelVersion: 'v2.1.0' },
      { deviceId: 'edge-02', name: 'Edge Device 02', status: 'online', cpu: 78, memory: 85, powerStatus: 'battery', modelVersion: 'v2.1.0' },
      { deviceId: 'edge-03', name: 'Edge Device 03', status: 'offline', cpu: 0, memory: 0, powerStatus: 'charging', modelVersion: 'v1.9.2' },
      { deviceId: 'edge-04', name: 'Edge Device 04', status: 'online', cpu: 32, memory: 54, powerStatus: 'plugged', modelVersion: 'v2.1.0' },
      { deviceId: 'edge-05', name: 'Edge Device 05', status: 'online', cpu: 67, memory: 71, powerStatus: 'battery', modelVersion: 'v2.1.0' },
      { deviceId: 'edge-06', name: 'Edge Device 06', status: 'online', cpu: 28, memory: 41, powerStatus: 'plugged', modelVersion: 'v2.1.0' },
      { deviceId: 'edge-07', name: 'Edge Device 07', status: 'offline', cpu: 0, memory: 0, powerStatus: 'battery', modelVersion: 'v2.0.5' },
      { deviceId: 'edge-08', name: 'Edge Device 08', status: 'online', cpu: 55, memory: 68, powerStatus: 'plugged', modelVersion: 'v2.1.0' },
    ];

    deviceData.forEach((device) => {
      const id = this.nextDeviceId++;
      this.devices.set(id, {
        id,
        ...device,
        lastSync: new Date(),
        createdAt: new Date(),
      });
    });

    // Seed models
    const modelData = [
      { 
        name: 'MobileNetV2', 
        version: 'v2.1.0', 
        type: 'Original', 
        size: 14.2, 
        accuracy: 92.8, 
        status: 'active',
        filePath: '/models/mobilenet_v2_original.tflite'
      },
      { 
        name: 'MobileNetV2 (Quantized)', 
        version: 'v2.1.0', 
        type: 'Quantized', 
        size: 3.6, 
        accuracy: 91.2, 
        status: 'active',
        filePath: '/models/mobilenet_v2_quantized.tflite'
      },
      { 
        name: 'EfficientNet-Lite', 
        version: 'v1.0.0', 
        type: 'Quantized', 
        size: 4.8, 
        accuracy: 89.5, 
        status: 'inactive',
        filePath: '/models/efficientnet_lite.tflite'
      },
      { 
        name: 'MobileNetV2', 
        version: 'v2.0.5', 
        type: 'Quantized', 
        size: 3.5, 
        accuracy: 90.8, 
        status: 'deprecated',
        filePath: '/models/mobilenet_v2_quantized_old.tflite'
      },
    ];

    modelData.forEach((model) => {
      const id = this.nextModelId++;
      const now = new Date();
      this.models.set(id, {
        id,
        ...model,
        createdAt: now,
        updatedAt: now,
      });
    });

    // Seed some sample inference logs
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
        prediction: 'cat',
        confidence: Math.random() * 0.3 + 0.7,
        createdAt: new Date(now - Math.random() * 3600000),
      });
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = `user-${this.nextUserId++}`;
    const user: User = { id, ...insertUser };
    this.users.set(id, user);
    return user;
  }

  // Device methods
  async getDevices(): Promise<Device[]> {
    return Array.from(this.devices.values()).sort((a, b) => a.deviceId.localeCompare(b.deviceId));
  }

  async getDevice(id: number): Promise<Device | undefined> {
    return this.devices.get(id);
  }

  async getDeviceByDeviceId(deviceId: string): Promise<Device | undefined> {
    return Array.from(this.devices.values()).find(d => d.deviceId === deviceId);
  }

  async createDevice(device: InsertDevice): Promise<Device> {
    const id = this.nextDeviceId++;
    const newDevice: Device = {
      id,
      ...device,
      lastSync: device.lastSync || new Date(),
      createdAt: new Date(),
    };
    this.devices.set(id, newDevice);
    return newDevice;
  }

  async updateDevice(id: number, device: Partial<InsertDevice>): Promise<Device | undefined> {
    const existing = this.devices.get(id);
    if (!existing) return undefined;
    
    const updated: Device = {
      ...existing,
      ...device,
      lastSync: new Date(),
    };
    this.devices.set(id, updated);
    return updated;
  }

  async deleteDevice(id: number): Promise<boolean> {
    return this.devices.delete(id);
  }

  // Model methods
  async getModels(): Promise<Model[]> {
    return Array.from(this.models.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getModel(id: number): Promise<Model | undefined> {
    return this.models.get(id);
  }

  async createModel(model: InsertModel): Promise<Model> {
    const id = this.nextModelId++;
    const now = new Date();
    const newModel: Model = {
      id,
      ...model,
      createdAt: now,
      updatedAt: now,
    };
    this.models.set(id, newModel);
    return newModel;
  }

  async updateModel(id: number, model: Partial<InsertModel>): Promise<Model | undefined> {
    const existing = this.models.get(id);
    if (!existing) return undefined;
    
    const updated: Model = {
      ...existing,
      ...model,
      updatedAt: new Date(),
    };
    this.models.set(id, updated);
    return updated;
  }

  async deleteModel(id: number): Promise<boolean> {
    return this.models.delete(id);
  }

  // Deployment methods
  async getDeployments(): Promise<Deployment[]> {
    return Array.from(this.deployments.values()).sort((a, b) => b.deployedAt.getTime() - a.deployedAt.getTime());
  }

  async getDeployment(id: number): Promise<Deployment | undefined> {
    return this.deployments.get(id);
  }

  async getDeploymentsByDevice(deviceId: number): Promise<Deployment[]> {
    return Array.from(this.deployments.values())
      .filter(d => d.deviceId === deviceId)
      .sort((a, b) => b.deployedAt.getTime() - a.deployedAt.getTime());
  }

  async getDeploymentsByModel(modelId: number): Promise<Deployment[]> {
    return Array.from(this.deployments.values())
      .filter(d => d.modelId === modelId)
      .sort((a, b) => b.deployedAt.getTime() - a.deployedAt.getTime());
  }

  async createDeployment(deployment: InsertDeployment): Promise<Deployment> {
    const id = this.nextDeploymentId++;
    const newDeployment: Deployment = {
      id,
      ...deployment,
      deployedAt: new Date(),
    };
    this.deployments.set(id, newDeployment);
    return newDeployment;
  }

  async updateDeployment(id: number, deployment: Partial<InsertDeployment>): Promise<Deployment | undefined> {
    const existing = this.deployments.get(id);
    if (!existing) return undefined;
    
    const updated: Deployment = {
      ...existing,
      ...deployment,
    };
    this.deployments.set(id, updated);
    return updated;
  }

  // Inference Log methods
  async getInferenceLogs(limit: number = 50): Promise<InferenceLog[]> {
    return Array.from(this.inferenceLogs.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }

  async getRecentInferenceLogs(minutes: number, limit: number = 100): Promise<InferenceLog[]> {
    const cutoffTime = new Date(Date.now() - minutes * 60 * 1000);
    return Array.from(this.inferenceLogs.values())
      .filter(log => log.createdAt >= cutoffTime)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }

  async createInferenceLog(log: InsertInferenceLog): Promise<InferenceLog> {
    const id = this.nextInferenceLogId++;
    const newLog: InferenceLog = {
      id,
      ...log,
      createdAt: new Date(),
    };
    this.inferenceLogs.set(id, newLog);
    return newLog;
  }

  async getInferenceStatsByDevice(deviceId: number, hours: number): Promise<any> {
    const cutoffTime = new Date(Date.now() - hours * 60 * 60 * 1000);
    const logs = Array.from(this.inferenceLogs.values())
      .filter(log => log.deviceId === deviceId && log.createdAt >= cutoffTime);
    
    return {
      totalInferences: logs.length,
      avgLatency: logs.length > 0 
        ? logs.reduce((sum, log) => sum + log.latency, 0) / logs.length 
        : 0,
      successRate: logs.length > 0 
        ? logs.filter(log => log.success).length / logs.length 
        : 1,
    };
  }
}

export const storage = new MemStorage();
