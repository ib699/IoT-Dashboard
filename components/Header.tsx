
import React from 'react';
import { SignalIcon, RefreshIcon } from './icons/Icons';

interface HeaderProps {
  lastUpdated: Date;
  onRefresh: () => void;
}

const Header: React.FC<HeaderProps> = ({ lastUpdated, onRefresh }) => {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm sticky top-0 z-10 shadow-lg border-b border-slate-700">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <SignalIcon className="h-8 w-8 text-cyan-400" />
            <h1 className="text-2xl font-bold text-white ml-3">
              IoT Network Dashboard
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-xs text-slate-400">Last updated</p>
              <p className="text-sm font-medium text-slate-200">
                {lastUpdated.toLocaleTimeString()}
              </p>
            </div>
            <button
              onClick={onRefresh}
              className="p-2 rounded-full text-slate-300 hover:bg-slate-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 transition-colors"
              aria-label="Refresh data"
            >
              <RefreshIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
