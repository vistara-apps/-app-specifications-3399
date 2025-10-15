import React from 'react';
import { X, Gift, Trophy, Zap } from 'lucide-react';

interface WelcomeModalProps {
  onClose: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="mx-4 max-w-sm w-full">
        <div className="card p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Welcome to TicTacChain!</h2>
            <button
              onClick={onClose}
              className="text-textMuted hover:text-text transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-success/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Gift className="w-4 h-4 text-success" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Free Starter NFTs</h3>
                <p className="text-xs text-textMuted">Get your first X and O pieces to start playing</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Trophy className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Compete & Win</h3>
                <p className="text-xs text-textMuted">Join tournaments and climb the leaderboard</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-warning/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-warning" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Earn Rewards</h3>
                <p className="text-xs text-textMuted">Get tokens for every win and daily streaks</p>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full btn-primary"
          >
            Start Playing
          </button>
        </div>
      </div>
    </div>
  );
};