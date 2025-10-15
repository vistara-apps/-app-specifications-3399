import React, { useState } from 'react';
import { Package, Star, ShoppingBag, Sparkles } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface NFTPiece {
  id: string;
  type: 'X' | 'O';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  name: string;
  price?: string;
  owned: boolean;
  equipped: boolean;
}

export const CollectionView: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'owned' | 'store'>('owned');
  const { createSession } = usePaymentContext();

  const pieces: NFTPiece[] = [
    { id: '1', type: 'X', rarity: 'common', name: 'Classic X', owned: true, equipped: true },
    { id: '2', type: 'O', rarity: 'common', name: 'Classic O', owned: true, equipped: true },
    { id: '3', type: 'X', rarity: 'rare', name: 'Neon X', owned: true, equipped: false },
    { id: '4', type: 'O', rarity: 'epic', name: 'Flame O', owned: false, equipped: false, price: '$8' },
    { id: '5', type: 'X', rarity: 'legendary', name: 'Diamond X', owned: false, equipped: false, price: '$25' },
    { id: '6', type: 'O', rarity: 'rare', name: 'Ice O', owned: false, equipped: false, price: '$5' },
  ];

  const getRarityStyles = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'nft-border-common bg-nftCommon/5';
      case 'rare': return 'nft-border-rare bg-nftRare/5';
      case 'epic': return 'nft-border-epic bg-nftEpic/5';
      case 'legendary': return 'nft-border-legendary bg-nftLegendary/5';
      default: return 'nft-border-common bg-nftCommon/5';
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-nftCommon';
      case 'rare': return 'text-nftRare';
      case 'epic': return 'text-nftEpic';
      case 'legendary': return 'text-nftLegendary';
      default: return 'text-nftCommon';
    }
  };

  const handlePurchase = async (piece: NFTPiece) => {
    try {
      await createSession(); // Payment for NFT purchase
      console.log(`Purchased: ${piece.name}`);
    } catch (error) {
      console.error('Failed to purchase NFT:', error);
    }
  };

  const handleEquip = (piece: NFTPiece) => {
    console.log(`Equipped: ${piece.name}`);
  };

  const filteredPieces = selectedTab === 'owned' 
    ? pieces.filter(p => p.owned)
    : pieces.filter(p => !p.owned);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Collection</h2>
        <p className="text-textMuted">Your NFT game pieces</p>
      </div>

      <div className="flex bg-surface rounded-lg p-1">
        {(['owned', 'store'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              selectedTab === tab
                ? 'bg-primary text-white'
                : 'text-textMuted hover:text-text'
            }`}
          >
            {tab === 'owned' ? (
              <span className="flex items-center justify-center">
                <Package className="w-4 h-4 mr-1" />
                Owned
              </span>
            ) : (
              <span className="flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 mr-1" />
                Store
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {filteredPieces.map((piece) => (
          <div
            key={piece.id}
            className={`card p-4 border-2 ${getRarityStyles(piece.rarity)} card-hover`}
          >
            <div className="text-center mb-3">
              <div className="w-16 h-16 mx-auto mb-2 bg-surface rounded-lg flex items-center justify-center text-3xl font-bold border">
                {piece.type}
              </div>
              <h3 className="font-semibold text-sm">{piece.name}</h3>
              <div className={`text-xs capitalize ${getRarityColor(piece.rarity)} flex items-center justify-center mt-1`}>
                <Star className="w-3 h-3 mr-1" />
                {piece.rarity}
              </div>
            </div>

            {selectedTab === 'owned' ? (
              <div className="space-y-2">
                {piece.equipped ? (
                  <div className="text-xs text-success text-center font-medium">
                    ✓ Equipped
                  </div>
                ) : (
                  <button
                    onClick={() => handleEquip(piece)}
                    className="w-full btn-primary text-xs py-2"
                  >
                    Equip
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <div className="text-center">
                  <div className="font-bold text-warning">{piece.price}</div>
                </div>
                <button
                  onClick={() => handlePurchase(piece)}
                  className="w-full btn-primary text-xs py-2"
                >
                  Buy Now
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredPieces.length === 0 && (
        <div className="card p-8 text-center">
          {selectedTab === 'owned' ? (
            <>
              <Package className="w-12 h-12 text-textMuted mx-auto mb-3" />
              <h3 className="font-semibold mb-2">No pieces owned</h3>
              <p className="text-sm text-textMuted mb-4">Get your first NFT pieces from the store</p>
              <button
                onClick={() => setSelectedTab('store')}
                className="btn-primary"
              >
                Visit Store
              </button>
            </>
          ) : (
            <>
              <ShoppingBag className="w-12 h-12 text-textMuted mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Store coming soon</h3>
              <p className="text-sm text-textMuted">New NFT pieces will be available soon</p>
            </>
          )}
        </div>
      )}

      {selectedTab === 'owned' && filteredPieces.length > 0 && (
        <div className="card p-4">
          <h3 className="font-semibold mb-3 flex items-center">
            <Sparkles className="w-4 h-4 mr-2 text-warning" />
            Collection Stats
          </h3>
          <div className="grid grid-cols-4 gap-2 text-center text-sm">
            <div>
              <div className="font-bold text-nftCommon">2</div>
              <div className="text-xs text-textMuted">Common</div>
            </div>
            <div>
              <div className="font-bold text-nftRare">1</div>
              <div className="text-xs text-textMuted">Rare</div>
            </div>
            <div>
              <div className="font-bold text-nftEpic">0</div>
              <div className="text-xs text-textMuted">Epic</div>
            </div>
            <div>
              <div className="font-bold text-nftLegendary">0</div>
              <div className="text-xs text-textMuted">Legendary</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};