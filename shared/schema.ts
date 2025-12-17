import { z } from "zod";

// Type definitions
export type User = {
  id: string;
  username: string;
  password: string;
};

export type Device = {
  id: number;
  deviceId: string;
  name: string;
  status: string;
  cpu: number;
  memory: number;
  powerStatus: string;
  lastSync: Date;
  modelVersion?: string | null;
  createdAt: Date;
};

export type Model = {
  id: number;
  name: string;
  version: string;
  type: string;
  size: number;
  accuracy: number;
  status: string;
  filePath?: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type Deployment = {
  id: number;
  modelId: number;
  deviceId: number;
  status: string;
  message?: string | null;
  deployedAt: Date;
};

export type InferenceLog = {
  id: number;
  deviceId: number;
  modelId: number;
  latency: number;
  success: boolean;
  prediction?: string | null;
  confidence?: number | null;
  createdAt: Date;
};

// Insert schemas
export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export const insertDeviceSchema = z.object({
  deviceId: z.string(),
  name: z.string(),
  status: z.string().default('offline'),
  cpu: z.number().default(0),
  memory: z.number().default(0),
  powerStatus: z.string().default('battery'),
  lastSync: z.date().optional(),
  modelVersion: z.string().optional().nullable(),
});

export const insertModelSchema = z.object({
  name: z.string(),
  version: z.string(),
  type: z.string(),
  size: z.number(),
  accuracy: z.number(),
  status: z.string().default('active'),
  filePath: z.string().optional().nullable(),
});

export const insertDeploymentSchema = z.object({
  modelId: z.number(),
  deviceId: z.number(),
  status: z.string().default('pending'),
  message: z.string().optional().nullable(),
});

export const insertInferenceLogSchema = z.object({
  deviceId: z.number(),
  modelId: z.number(),
  latency: z.number(),
  success: z.boolean().default(true),
  prediction: z.string().optional().nullable(),
  confidence: z.number().optional().nullable(),
});

// Insert types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertDevice = z.infer<typeof insertDeviceSchema>;
export type InsertModel = z.infer<typeof insertModelSchema>;
export type InsertDeployment = z.infer<typeof insertDeploymentSchema>;
export type InsertInferenceLog = z.infer<typeof insertInferenceLogSchema>;
