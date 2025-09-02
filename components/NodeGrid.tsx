
import React from 'react';
import type { Node } from '../types';
import NodeCard from './NodeCard';

interface NodeGridProps {
  nodes: Node[];
}

const NodeGrid: React.FC<NodeGridProps> = ({ nodes }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
      {nodes.map((node) => (
        <NodeCard key={node.id} node={node} />
      ))}
    </div>
  );
};

export default NodeGrid;
