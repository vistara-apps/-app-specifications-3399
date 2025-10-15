import React from 'react';
import { Trophy, Target, Flame, Crown, TrendingUp, Calendar } from 'lucide-react';

export const ProfileView: React.FC = () => {
  const stats = {
    rank: 42,
    elo: 1247,
    wins: 12,
    losses: 3,
    winRate: 80,
    streak: 3,
    tokensEarned: 0.245,
    gamesPlayed: 15,
  };

  const achievements = [
    { id: '1', name: 'First Win', icon: Trophy, earned: true, color: 'text-warning' },
    { id: '2', name: '5 Win Streak', icon: Flame, earned: true, color: 'text-error' },
    { id: '3', name: 'Tournament Winner', icon: Crown, earned: false, color: 'text-nftLegendary' },
    { id: '4', name: 'Perfect Game', icon: Target, earned: false, color: 'text-primary' },
  ];

  const recentMatches = [
    { id: '1', opponent: 'CryptoMaster', result: 'win', time: '2 hours ago' },
    { id: '2', opponent: 'ChainPlayer', result: 'win', time: '5 hours ago' },
    { id: '3', opponent: 'Web3Gamer', result: 'loss', time: '1 day ago' },
    { id: '4', opponent: 'NFTCollector', result: 'win', time: '2 days ago' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Profile</h2>
        <p className="text-textMuted">Your TicTacChain journey</p>
      </div>

      {/* Profile Header */}
      <div className="card p-6 text-center">
        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-3">
          TTC
        </div>
        <h3 className="font-bold text-lg">TicTacChainUser</h3>
        <div className="flex items-center justify-center space-x-2 text-sm text-textMuted">
          <TrendingUp className="w-4 h-4" />
          <span>Rank #{stats.rank} • {stats.elo} ELO</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-success mb-1">{stats.wins}</div>
          <div className="text-sm text-textMuted">Wins</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-error mb-1">{stats.losses}</div>
          <div className="text-sm text-textMuted">Losses</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-warning mb-1">{stats.winRate}%</div>
          <div className="text-sm text-textMuted">Win Rate</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-primary mb-1">{stats.streak}</div>
          <div className="text-sm text-textMuted">Current Streak</div>
        </div>
      </div>

      {/* Achievements */}
      <div className="card p-4">
        <h3 className="font-semibold mb-3 flex items-center">
          <Trophy className="w-4 h-4 mr-2 text-warning" />
          Achievements
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <div
                key={achievement.id}
                className={`p-3 rounded-lg border ${
                  achievement.earned
                    ? 'bg-success/10 border-success/30'
                    : 'bg-surface border-border opacity-50'
                }`}
              >
                <Icon className={`w-5 h-5 mb-2 ${achievement.earned ? achievement.color : 'text-textMuted'}`} />
                <div className="text-sm font-medium">{achievement.name}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Earnings */}
      <div className="card p-4">
        <h3 className="font-semibold mb-3">Earnings</h3>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-bold text-warning">{stats.tokensEarned} TTC</div>
            <div className="text-sm text-textMuted">Total Earned</div>
          </div>
          <button className="btn-primary text-sm px-4 py-2">
            Claim Rewards
          </button>
        </div>
      </div>

      {/* Recent Matches */}
      <div className="card p-4">
        <h3 className="font-semibold mb-3 flex items-center">
          <Calendar className="w-4 h-4 mr-2" />
          Recent Matches
        </h3>
        <div className="space-y-3">
          {recentMatches.map((match) => (
            <div key={match.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  match.result === 'win' ? 'bg-success' : 'bg-error'
                }`} />
                <div>
                  <div className="font-medium text-sm">vs {match.opponent}</div>
                  <div className="text-xs text-textMuted">{match.time}</div>
                </div>
              </div>
              <div className={`text-sm font-semibold capitalize ${
                match.result === 'win' ? 'text-success' : 'text-error'
              }`}>
                {match.result}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};