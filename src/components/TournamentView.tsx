import React, { useState } from 'react';
import { Trophy, Clock, Users, Coins, ChevronRight } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface Tournament {
  id: string;
  name: string;
  prizePool: string;
  entryFee: string;
  participants: number;
  maxParticipants: number;
  startTime: string;
  status: 'upcoming' | 'active' | 'completed';
}

export const TournamentView: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'active' | 'upcoming' | 'completed'>('active');
  const { createSession } = usePaymentContext();

  const tournaments: Tournament[] = [
    {
      id: '1',
      name: 'Daily Duel',
      prizePool: '$50',
      entryFee: '$5',
      participants: 23,
      maxParticipants: 32,
      startTime: '2:00 PM',
      status: 'upcoming'
    },
    {
      id: '2',
      name: 'Speed Round',
      prizePool: '$25',
      entryFee: '$2',
      participants: 16,
      maxParticipants: 16,
      startTime: 'Live',
      status: 'active'
    },
    {
      id: '3',
      name: 'Weekly Championship',
      prizePool: '$200',
      entryFee: '$15',
      participants: 8,
      maxParticipants: 64,
      startTime: 'Saturday 6PM',
      status: 'upcoming'
    }
  ];

  const handleJoinTournament = async (tournament: Tournament) => {
    try {
      await createSession(); // Payment for tournament entry
      // Tournament join logic here
      console.log(`Joined tournament: ${tournament.name}`);
    } catch (error) {
      console.error('Failed to join tournament:', error);
    }
  };

  const filteredTournaments = tournaments.filter(t => t.status === selectedTab);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Tournaments</h2>
        <p className="text-textMuted">Compete for prizes and glory</p>
      </div>

      <div className="flex bg-surface rounded-lg p-1">
        {(['active', 'upcoming', 'completed'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              selectedTab === tab
                ? 'bg-primary text-white'
                : 'text-textMuted hover:text-text'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredTournaments.map((tournament) => (
          <div key={tournament.id} className="card p-4 card-hover">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  tournament.status === 'active' ? 'bg-success/20' :
                  tournament.status === 'upcoming' ? 'bg-primary/20' :
                  'bg-textMuted/20'
                }`}>
                  <Trophy className={`w-5 h-5 ${
                    tournament.status === 'active' ? 'text-success' :
                    tournament.status === 'upcoming' ? 'text-primary' :
                    'text-textMuted'
                  }`} />
                </div>
                <div>
                  <h3 className="font-semibold">{tournament.name}</h3>
                  <div className="flex items-center space-x-2 text-sm text-textMuted">
                    <Clock className="w-3 h-3" />
                    <span>{tournament.startTime}</span>
                  </div>
                </div>
              </div>
              {tournament.status === 'active' && (
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              )}
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="flex items-center justify-center text-warning mb-1">
                  <Coins className="w-4 h-4 mr-1" />
                  <span className="font-bold">{tournament.prizePool}</span>
                </div>
                <div className="text-xs text-textMuted">Prize Pool</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center text-primary mb-1">
                  <Users className="w-4 h-4 mr-1" />
                  <span className="font-bold">{tournament.participants}/{tournament.maxParticipants}</span>
                </div>
                <div className="text-xs text-textMuted">Players</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-accent mb-1">{tournament.entryFee}</div>
                <div className="text-xs text-textMuted">Entry Fee</div>
              </div>
            </div>

            <div className="flex space-x-2">
              {tournament.status === 'upcoming' && (
                <button
                  onClick={() => handleJoinTournament(tournament)}
                  className="flex-1 btn-primary text-sm py-2"
                  disabled={tournament.participants >= tournament.maxParticipants}
                >
                  {tournament.participants >= tournament.maxParticipants ? 'Full' : 'Join Tournament'}
                </button>
              )}
              {tournament.status === 'active' && (
                <button className="flex-1 btn-secondary text-sm py-2">
                  View Bracket
                </button>
              )}
              {tournament.status === 'completed' && (
                <button className="flex-1 btn-ghost text-sm py-2">
                  View Results
                </button>
              )}
              <button className="btn-ghost px-3 py-2">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTournaments.length === 0 && (
        <div className="card p-8 text-center">
          <Trophy className="w-12 h-12 text-textMuted mx-auto mb-3" />
          <h3 className="font-semibold mb-2">No tournaments</h3>
          <p className="text-sm text-textMuted">Check back later for new tournaments</p>
        </div>
      )}

      <div className="card p-4">
        <h3 className="font-semibold mb-3">Tournament Rules</h3>
        <div className="space-y-2 text-sm text-textMuted">
          <div>• Single elimination bracket format</div>
          <div>• 5-minute time limit per move</div>
          <div>• Entry fees go to prize pool (80%) and platform (20%)</div>
          <div>• Winners advance automatically</div>
        </div>
      </div>
    </div>
  );
};