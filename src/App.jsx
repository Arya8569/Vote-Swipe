import React from 'react';
import { useAtom } from 'jotai';
import { sessionAtom } from './store/atom';
import RegistrationScreen from './screens/RegistrationScreen';
import GenreScreen from './screens/GenreScreen';
import HandoffScreen from './screens/HandoffScreen';
import VotingScreen from './screens/VotingScreen';
import RevealScreen from './screens/RevealScreen';

function App() {
  const [session] = useAtom(sessionAtom);

  // Dynamic Backgrounds based on genre
  const getAmbientColors = () => {
    switch(session.selectedGenre) {
      case 'Horror': return { b1: 'rgba(220,38,38,0.6)', b2: 'rgba(153,27,27,0.5)' }; // Red
      case 'Sci-Fi': return { b1: 'rgba(6,182,212,0.6)', b2: 'rgba(59,130,246,0.5)' }; // Cyan/Blue
      case 'Action': return { b1: 'rgba(249,115,22,0.6)', b2: 'rgba(239,68,68,0.5)' }; // Orange/Red
      case 'Comedy': return { b1: 'rgba(234,179,8,0.6)', b2: 'rgba(249,115,22,0.5)' }; // Yellow/Orange
      case 'Drama': return { b1: 'rgba(71,85,105,0.6)', b2: 'rgba(15,23,42,0.5)' }; // Slate
      case 'Romance': return { b1: 'rgba(236,72,153,0.6)', b2: 'rgba(192,38,211,0.5)' }; // Pink/Fuchsia
      case 'Rom-Coms': return { b1: 'rgba(244,114,182,0.6)', b2: 'rgba(250,204,21,0.5)' }; // Pink/Yellow
      default: return { b1: 'rgba(79,70,229,0.8)', b2: 'rgba(147,51,234,0.6)' }; // Default Indigo/Purple
    }
  };

  const colors = getAmbientColors();

  return (
    <>
      <div className="ambient-bg">
        <div className="ambient-blob-1" style={{ background: `radial-gradient(circle, ${colors.b1} 0%, rgba(0,0,0,0) 70%)` }}></div>
        <div className="ambient-blob-2" style={{ background: `radial-gradient(circle, ${colors.b2} 0%, rgba(0,0,0,0) 70%)` }}></div>
      </div>
      
      <div className="relative z-10 w-full h-[100dvh] overflow-y-auto text-white font-sans selection:bg-indigo-500/30">
        {session.screen === 'REGISTRATION' && <RegistrationScreen />}
        {session.screen === 'GENRE_SELECTION' && <GenreScreen />}
        {session.screen === 'HANDOFF' && <HandoffScreen />}
        {session.screen === 'VOTING' && <VotingScreen />}
        {session.screen === 'REVEAL' && <RevealScreen />}
      </div>
    </>
  );
}

export default App;
