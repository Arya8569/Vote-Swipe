import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAtom } from 'jotai';
import { sessionAtom, triggerRematchAtom } from '../store/atom';
import confetti from 'canvas-confetti';
import { Trophy, Star, Heart, X, Check, RefreshCcw, Medal } from 'lucide-react';
import Beams from '../components/Beams';
import BorderGlow from '../components/BorderGlow';

export default function RevealScreen() {
  const [session] = useAtom(sessionAtom);
  const [, triggerRematch] = useAtom(triggerRematchAtom);
  const [phase, setPhase] = useState('COUNTDOWN'); // COUNTDOWN, REVEAL, MATRIX
  const [countdown, setCountdown] = useState(5);
  const [rankedMovies, setRankedMovies] = useState([]);

  useEffect(() => {
    // Calculate Ranked Movies
    const scores = session.masterDeck.map(movie => {
      let total = 0;
      session.participants.forEach(p => {
        total += session.votes[p]?.[movie.id] || 0;
      });
      return { ...movie, totalScore: total };
    }).sort((a, b) => b.totalScore - a.totalScore);
    
    setRankedMovies(scores);

    // Countdown Logic
    if (phase === 'COUNTDOWN') {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setPhase('REVEAL');
            triggerConfetti();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [session, phase]);

  const triggerConfetti = () => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  };

  if (phase === 'COUNTDOWN') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[100dvh]">
        <motion.h2 
          className="text-2xl text-white/70 mb-8 uppercase tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Calculating Results
        </motion.h2>
        <motion.div 
          key={countdown}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.5, opacity: 0 }}
          className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500 drop-shadow-[0_0_40px_rgba(129,140,248,0.8)]"
        >
          {countdown}
        </motion.div>
      </div>
    );
  }

  const winner = rankedMovies[0];
  const podium = rankedMovies.slice(0, 3);

  return (
    <div className="min-h-[100dvh] py-12 px-4 overflow-y-auto relative">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <Beams
          beamWidth={2}
          beamHeight={15}
          beamNumber={12}
          lightColor="#818cf8"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={0}
        />
      </div>
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Winner Reveal */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 100 }}
          className="w-full max-w-md relative mb-16 z-10"
        >
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-yellow-500 text-black px-6 py-2 rounded-full font-bold flex items-center gap-2 z-20 shadow-[0_0_30px_rgba(234,179,8,0.5)]">
            <Trophy size={20} /> The Winner
          </div>
          
          <BorderGlow
            edgeSensitivity={30}
            glowColor="40 80 80"
            backgroundColor="transparent"
            borderRadius={24}
            glowRadius={40}
            glowIntensity={1.0}
            coneSpread={25}
            animated={true}
            colors={['#eab308', '#f59e0b', '#d97706']}
            className="w-full h-full"
          >
            <div className="rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(234,179,8,0.2)] border-2 border-yellow-500/50 relative">
              <img src={winner?.posterUrl} alt={winner?.title} className="w-full h-[400px] sm:h-[600px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">{winner?.title}</h1>
                <p className="text-sm sm:text-base text-white/80 line-clamp-3 sm:line-clamp-none">{winner?.description}</p>
              </div>
            </div>
          </BorderGlow>
        </motion.div>

        {/* Podium Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="w-full mb-12"
        >
          <h3 className="text-2xl font-bold mb-6 text-center text-white/80 tracking-widest uppercase">The Podium</h3>
          <div className="flex justify-center items-end gap-2 sm:gap-4 h-56 sm:h-64">
            {/* 2nd Place */}
            {podium[1] && (
              <div className="flex flex-col items-center w-1/3 max-w-[200px]">
                <img src={podium[1].posterUrl} className="w-full aspect-[2/3] object-cover rounded-t-xl opacity-80" />
                <div className="w-full bg-slate-400 text-slate-900 font-bold py-2 sm:py-3 text-center rounded-b-xl flex flex-col items-center">
                  <span className="text-xs sm:text-sm">2ND</span>
                  <span className="text-base sm:text-xl leading-tight">{podium[1].totalScore} pts</span>
                </div>
              </div>
            )}
            {/* 1st Place */}
            {podium[0] && (
              <div className="flex flex-col items-center w-1/3 max-w-[220px] -translate-y-2 sm:-translate-y-4">
                <img src={podium[0].posterUrl} className="w-full aspect-[2/3] object-cover rounded-t-xl shadow-[0_0_30px_rgba(234,179,8,0.3)] border-2 border-yellow-500" />
                <div className="w-full bg-yellow-500 text-yellow-950 font-black py-3 sm:py-4 text-center rounded-b-xl flex flex-col items-center">
                  <span className="text-xs sm:text-sm">1ST</span>
                  <span className="text-lg sm:text-2xl leading-tight">{podium[0].totalScore} pts</span>
                </div>
              </div>
            )}
            {/* 3rd Place */}
            {podium[2] && (
              <div className="flex flex-col items-center w-1/3 max-w-[200px] translate-y-2 sm:translate-y-4">
                <img src={podium[2].posterUrl} className="w-full aspect-[2/3] object-cover rounded-t-xl opacity-60" />
                <div className="w-full bg-orange-700 text-orange-100 font-bold py-1 sm:py-2 text-center rounded-b-xl flex flex-col items-center">
                  <span className="text-xs sm:text-sm">3RD</span>
                  <span className="text-sm sm:text-lg leading-tight">{podium[2].totalScore} pts</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Results Matrix */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 overflow-hidden mb-12"
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Star className="text-yellow-500" /> The Verdict
          </h3>
          
          <div className="overflow-x-auto pb-4">
            <table className="w-full text-left border-collapse min-w-max">
              <thead>
                <tr>
                  <th className="p-4 border-b border-white/10 text-white/50 font-medium">Movie</th>
                  {session.participants.map(p => (
                    <th key={p} className="p-4 border-b border-white/10 text-center font-medium">{p}</th>
                  ))}
                  <th className="p-4 border-b border-white/10 text-center font-bold text-indigo-400">Total</th>
                </tr>
              </thead>
              <tbody>
                {rankedMovies.slice(0, 10).map((movie) => {
                  return (
                    <tr key={movie.id} className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 border-b border-white/5 font-medium flex items-center gap-3">
                        <img src={movie.posterUrl} className="w-10 h-14 rounded object-cover" />
                        <span className="truncate max-w-[150px] block" title={movie.title}>{movie.title}</span>
                      </td>
                      {session.participants.map(p => {
                        const score = session.votes[p]?.[movie.id];
                        return (
                          <td key={p} className="p-4 border-b border-white/5 text-center">
                            {score === 3 && <Heart size={20} className="mx-auto text-sky-500" />}
                            {score === 1 && <Check size={20} className="mx-auto text-emerald-500" />}
                            {score === 0 && <X size={20} className="mx-auto text-red-500/50" />}
                            {score === undefined && <span className="text-white/20">-</span>}
                          </td>
                        );
                      })}
                      <td className="p-4 border-b border-white/5 text-center font-bold text-xl group-hover:text-indigo-400 transition-colors">
                        {movie.totalScore}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Rematch Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          onClick={() => triggerRematch(winner.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-full font-bold shadow-lg shadow-indigo-500/30 transition-colors"
        >
          <RefreshCcw size={24} />
          Rematch (Without Winner)
        </motion.button>
      </div>
    </div>
  );
}
