
import React from 'react';
import type { Device } from '../types';
import { DeviceStatus, DeviceType } from '../types';
import { ThermometerIcon, LightbulbIcon, LockClosedIcon, WifiIcon, BatteryIcon, MotionIcon, HumidityIcon } from './icons/Icons';

const DeviceIcon: React.FC<{ type: DeviceType, className?: string }> = ({ type, className = "h-5 w-5" }) => {
    switch (type) {
        case DeviceType.TempSensor:
            return <ThermometerIcon className={className} />;
        case DeviceType.HumiditySensor:
            return <HumidityIcon className={className} />;
        case DeviceType.SmartLight:
            return <LightbulbIcon className={className} />;
        case DeviceType.SmartLock:
            return <LockClosedIcon className={className} />;
        case DeviceType.MotionDetector:
            return <MotionIcon className={className} />;
        default:
            return <WifiIcon className={className} />;
    }
};

const StatusIndicator: React.FC<{ status: DeviceStatus }> = ({ status }) => {
  const statusStyles: Record<DeviceStatus, string> = {
    [DeviceStatus.Online]: 'bg-green-500',
    [DeviceStatus.Offline]: 'bg-slate-500',
    [DeviceStatus.LowBattery]: 'bg-amber-500',
  };

  return (
    <div className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${statusStyles[status]}`}></span>
      <span className="text-xs font-medium text-slate-300">{status}</span>
    </div>
  );
};

const DeviceCard: React.FC<{ device: Device }> = ({ device }) => {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg border border-slate-700">
      <div className="flex items-center gap-3">
        <div className="text-slate-400">
            <DeviceIcon type={device.type} />
        </div>
        <div>
          <p className="font-semibold text-sm text-white">{device.name}</p>
          <p className="text-xs text-slate-400">{device.type}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          {Object.entries(device.metrics).map(([key, value]) => (
            <p key={key} className="text-xs text-slate-300">
              <span className="capitalize text-slate-400">{key}: </span>
              <span className="font-mono font-medium text-white">{value}</span>
            </p>
          ))}
        </div>
        <StatusIndicator status={device.status} />
      </div>
    </div>
  );
};

export default DeviceCard;
