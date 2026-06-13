export type DeviceInfo = {
  device_id: string;
  name: string;
  chip_model: string;
  ip_address?: string;
  firmware_version?: string;
  capabilities: string[];
  connected: boolean;
  last_seen_ms: number;
};

export type DataMode = "static" | "mock-live" | "websocket";

