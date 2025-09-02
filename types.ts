
export enum DeviceStatus {
  Online = 'Online',
  Offline = 'Offline',
  LowBattery = 'Low Battery',
}

export enum DeviceType {
  TempSensor = 'Temperature Sensor',
  HumiditySensor = 'Humidity Sensor',
  SmartLight = 'Smart Light',
  SmartLock = 'Smart Lock',
  MotionDetector = 'Motion Detector',
}

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  status: DeviceStatus;
  metrics: Record<string, string | number>;
}

export enum NodeStatus {
  Active = 'Active',
  Inactive = 'Inactive',
  Error = 'Error',
}

export interface Node {
  id: string;
  name: string;
  location: string;
  status: NodeStatus;
  devices: Device[];
}
