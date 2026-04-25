import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useAtom } from 'jotai';
import { sessionAtom, recordVoteAtom } from '../store/atom';
import Card from './Card';
import { Undo2, X, Heart, Check } from 'lucide-react';

export default function CardStack({ onFinish }) {
  const [session] = useAtom(sessionAtom);
  const [, recordVote] = useAtom(recordVoteAtom);
  
  // Local state for the index of the deck the current user is on
  const [currentIndex, setCurrentIndex] = useState(0);
  const deck = session.masterDeck;

  const handleVote = (movieId, score) => {
    recordVote({ movieId, score });
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      if (currentIndex >= deck.length - 1) {
        onFinish();
      }
    }, 300); // Wait for exit animation
  };

  const handleManualVote = (score) => {
    if (currentIndex >= deck.length) return;
    const movieId = deck[currentIndex].id;
    // We could animate the card here, but for simplicity we'll just record it
    handleVote(movieId, score);
  };

  const handleUndo = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      // We would also need an action to remove the last vote, 
      // but for hackathon scope, we just let them overwrite the vote when they swipe again.
    }
  };

  // Only render top 3 cards for performance
  const visibleCards = deck.slice(currentIndex, currentIndex + 3).reverse();
  const topCardIndexInDeck = currentIndex;

  if (currentIndex >= deck.length) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <h2 className="text-2xl font-bold text-white mb-4">You're all set!</h2>
        <p className="text-white/60 mb-8">Waiting for others...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full max-w-sm mx-auto">
      {/* Progress Bar */}
      <div className="flex flex-col items-center mb-6">
        <span className="text-xs font-semibold tracking-widest uppercase text-white/50 mb-2">
          Card {currentIndex + 1} of {deck.length}
        </span>
        <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-500 h-full transition-all duration-300"
            style={{ width: `${((currentIndex) / deck.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Card Area */}
      <div className="relative flex-1 w-full flex items-center justify-center perspective-1000">
        <AnimatePresence>
          {visibleCards.map((movie, index) => {
            // Because we reversed visibleCards, the top card is the last element
            const isTop = index === visibleCards.length - 1;
            // Reverse index calculation for visual stacking
            const visualIndex = visibleCards.length - 1 - index;
            
            return (
              <Card 
                key={movie.id}
                movie={movie}
                isTop={isTop}
                index={visualIndex}
                onVote={handleVote}
              />
            );
          })}
        </AnimatePresence>
      </div>

      {/* Manual Controls */}
      <div className="mt-4 sm:mt-8 flex items-center justify-center gap-3 sm:gap-6 pb-4 sm:pb-0">
        <button 
          onClick={handleUndo}
          disabled={currentIndex === 0}
          className="p-2 sm:p-3 rounded-full bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-white transition-colors disabled:opacity-30"
        >
          <Undo2 className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        
        <button 
          onClick={() => handleManualVote(0)}
          className="p-3 sm:p-4 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 hover:bg-red-500/20 transition-colors"
        >
          <X className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>

        <button 
          onClick={() => handleManualVote(3)}
          className="p-3 sm:p-4 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-500 hover:bg-sky-500/20 transition-colors"
        >
          <Heart className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>

        <button 
          onClick={() => handleManualVote(1)}
          className="p-3 sm:p-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/20 transition-colors"
        >
          <Check className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>
      </div>
    </div>
  );
}
