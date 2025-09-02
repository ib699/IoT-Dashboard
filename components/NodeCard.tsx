
import React from 'react';
import { Node, NodeStatus, DeviceStatus } from '../types';
import DeviceCard from './DeviceCard';
import { ServerIcon, LocationMarkerIcon } from './icons/Icons';

interface NodeCardProps {
  node: Node;
}

const NodeStatusIndicator: React.FC<{ status: NodeStatus }> = ({ status }) => {
  const baseClasses = "px-3 py-1 text-xs font-semibold rounded-full inline-block";
  const statusConfig = {
    [NodeStatus.Active]: {
      classes: "bg-green-500/20 text-green-300",
      label: "Active"
    },
    [NodeStatus.Inactive]: {
      classes: "bg-slate-500/20 text-slate-300",
      label: "Inactive"
    },
    [NodeStatus.Error]: {
      classes: "bg-red-500/20 text-red-300",
      label: "Error"
    },
  };
  const config = statusConfig[status];
  return <span className={`${baseClasses} ${config.classes}`}>{config.label}</span>;
};


const NodeCard: React.FC<NodeCardProps> = ({ node }) => {
  const onlineDevices = node.devices.filter(d => d.status === DeviceStatus.Online).length;

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-cyan-500/10 hover:border-slate-600">
      <div className="p-5">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <ServerIcon className="h-8 w-8 text-slate-400" />
                <div>
                    <h2 className="text-xl font-bold text-white">{node.name}</h2>
                    <div className="flex items-center text-sm text-slate-400 mt-1">
                      <LocationMarkerIcon className="h-4 w-4 mr-1.5" />
                      <span>{node.location}</span>
                    </div>
                </div>
            </div>
          <NodeStatusIndicator status={node.status} />
        </div>
        <div className="mt-4 text-sm text-slate-300">
          <span className="font-semibold text-white">{onlineDevices} / {node.devices.length}</span> Devices Online
        </div>
      </div>
      
      {node.devices.length > 0 && (
        <div className="bg-slate-900/50 p-5 pt-3">
          <h3 className="text-sm font-semibold text-slate-400 mb-3">Connected Devices</h3>
          <div className="space-y-3">
            {node.devices.map((device) => (
              <DeviceCard key={device.id} device={device} />
            ))}
          </div>
        </div>
      )}

      {node.devices.length === 0 && (
         <div className="bg-slate-900/50 p-5 text-center text-slate-500 text-sm">
            No devices connected to this node.
        </div>
      )}
    </div>
  );
};

export default NodeCard;
