import React from 'react';
import { Play, Trophy, Package, User } from 'lucide-react';

type Tab = 'play' | 'tournaments' | 'collection' | 'profile';

interface NavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'play' as Tab, label: 'Play', icon: Play },
    { id: 'tournaments' as Tab, label: 'Tournaments', icon: Trophy },
    { id: 'collection' as Tab, label: 'Collection', icon: Package },
    { id: 'profile' as Tab, label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border">
      <div className="max-w-md mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-lg transition-colors duration-200 ${
                  isActive 
                    ? 'text-primary bg-primary/10' 
                    : 'text-textMuted hover:text-text hover:bg-surfaceHover'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};