
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import NodeGrid from './components/NodeGrid';
import type { Node } from './types';
import { mockNodes } from './data/mockData';

const App: React.FC = () => {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    // Initial data load
    setNodes(mockNodes);
  }, []);

  const handleRefresh = () => {
    // In a real app, you would fetch new data here.
    // For this demo, we'll just update the timestamp.
    setLastUpdated(new Date());
    // You could also slightly randomize mock data here to simulate changes
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header lastUpdated={lastUpdated} onRefresh={handleRefresh} />
      <main className="p-4 sm:p-6 lg:p-8">
        <NodeGrid nodes={nodes} />
      </main>
      <footer className="text-center p-4 text-slate-500 text-sm">
        <p>IoT Network Dashboard &copy; 2024</p>
      </footer>
    </div>
  );
};

export default App;
