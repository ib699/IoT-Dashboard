
import { Node, NodeStatus, Device, DeviceStatus, DeviceType } from '../types';

export const mockNodes: Node[] = [
  {
    id: 'node-001',
    name: 'Living Room Hub',
    location: 'First Floor',
    status: NodeStatus.Active,
    devices: [
      {
        id: 'dev-lr-01',
        name: 'Main Thermostat',
        type: DeviceType.TempSensor,
        status: DeviceStatus.Online,
        metrics: { temperature: '21.5°C', humidity: '45%' },
      },
      {
        id: 'dev-lr-02',
        name: 'Floor Lamp',
        type: DeviceType.SmartLight,
        status: DeviceStatus.Online,
        metrics: { state: 'On', brightness: '80%' },
      },
      {
        id: 'dev-lr-03',
        name: 'Front Door Lock',
        type: DeviceType.SmartLock,
        status: DeviceStatus.LowBattery,
        metrics: { state: 'Locked', battery: '15%' },
      },
      {
        id: 'dev-lr-04',
        name: 'Window Sensor',
        type: DeviceType.MotionDetector,
        status: DeviceStatus.Offline,
        metrics: { state: 'No Contact' },
      },
    ],
  },
  {
    id: 'node-002',
    name: 'Garden Controller',
    location: 'Backyard',
    status: NodeStatus.Active,
    devices: [
      {
        id: 'dev-ga-01',
        name: 'Soil Moisture Sensor',
        type: DeviceType.HumiditySensor,
        status: DeviceStatus.Online,
        metrics: { moisture: '65%' },
      },
      {
        id: 'dev-ga-02',
        name: 'Outdoor Temp',
        type: DeviceType.TempSensor,
        status: DeviceStatus.Online,
        metrics: { temperature: '18.2°C' },
      },
      {
        id: 'dev-ga-03',
        name: 'Patio Lights',
        type: DeviceType.SmartLight,
        status: DeviceStatus.Online,
        metrics: { state: 'Off', brightness: '0%' },
      },
    ],
  },
  {
    id: 'node-003',
    name: 'Upstairs Hub',
    location: 'Second Floor',
    status: NodeStatus.Error,
    devices: [
      {
        id: 'dev-up-01',
        name: 'Bedroom Thermostat',
        type: DeviceType.TempSensor,
        status: DeviceStatus.Offline,
        metrics: { temperature: 'N/A' },
      },
      {
        id: 'dev-up-02',
        name: 'Office Lights',
        type: DeviceType.SmartLight,
        status: DeviceStatus.Offline,
        metrics: { state: 'Unknown' },
      },
    ],
  },
    {
    id: 'node-004',
    name: 'Garage Gateway',
    location: 'Garage',
    status: NodeStatus.Inactive,
    devices: [],
  },
];
