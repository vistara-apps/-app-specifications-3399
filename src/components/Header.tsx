import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Trophy, Zap } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur-sm border-b border-border">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg">TicTacChain</h1>
              <p className="text-xs text-textMuted">Web3 Tic Tac Toe</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1 bg-surface px-2 py-1 rounded-md">
              <Zap className="w-4 h-4 text-warning" />
              <span className="text-sm font-semibold">0.245</span>
            </div>
            <div className="scale-75">
              <ConnectButton />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};