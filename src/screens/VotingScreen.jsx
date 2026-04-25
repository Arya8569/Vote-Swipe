import React from 'react';
import { motion } from 'framer-motion';
import { useAtom } from 'jotai';
import { sessionAtom, nextParticipantAtom } from '../store/atom';
import CardStack from '../components/CardStack';

export default function VotingScreen() {
  const [session] = useAtom(sessionAtom);
  const [, nextParticipant] = useAtom(nextParticipantAtom);
  const activeParticipant = session.participants[session.activeParticipantIndex];

  const handleFinishDeck = () => {
    nextParticipant();
  };

  const getMusicPath = (genre) => {
    switch(genre) {
      case 'Action': return '/genremusic/action.mp3';
      case 'Sci-Fi': return '/genremusic/scifi.mp3';
      case 'Horror': return '/genremusic/horror.mp3';
      case 'Comedy': return '/genremusic/comedy.mp3';
      case 'Drama': return '/genremusic/drama.mp3';
      case 'Romance': return '/genremusic/romance.mp3';
      case 'Rom-Coms': return '/genremusic/romcoms.mp3';
      default: return '';
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] overflow-hidden py-4 sm:py-8 px-4 relative">
      <audio autoPlay loop src={getMusicPath(session.selectedGenre)} />
      {/* Header */}
      <div className="text-center z-10 mb-4 shrink-0">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl font-medium text-white/80"
        >
          {activeParticipant}'s Turn
        </motion.h2>
      </div>

      {/* Main Voting Area */}
      <div className="flex-1 relative z-10 max-h-[800px]">
        <CardStack onFinish={handleFinishDeck} />
      </div>
    </div>
  );
}
