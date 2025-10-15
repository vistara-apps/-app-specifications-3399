import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Header } from './components/Header';
import { GameBoard } from './components/GameBoard';
import { TournamentView } from './components/TournamentView';
import { CollectionView } from './components/CollectionView';
import { ProfileView } from './components/ProfileView';
import { Navigation } from './components/Navigation';
import { WelcomeModal } from './components/WelcomeModal';

type Tab = 'play' | 'tournaments' | 'collection' | 'profile';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('play');
  const [showWelcome, setShowWelcome] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case 'play':
        return <GameBoard />;
      case 'tournaments':
        return <TournamentView />;
      case 'collection':
        return <CollectionView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <GameBoard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-md mx-auto bg-bg min-h-screen relative">
        <Header />
        
        <main className="px-4 pb-20 pt-4">
          {renderContent()}
        </main>

        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        
        {showWelcome && (
          <WelcomeModal onClose={() => setShowWelcome(false)} />
        )}
      </div>
    </div>
  );
}

export default App;