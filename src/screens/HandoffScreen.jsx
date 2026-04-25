import React from 'react';
import { motion } from 'framer-motion';
import { useAtom } from 'jotai';
import { sessionAtom } from '../store/atom';

export default function HandoffScreen() {
  const [session, setSession] = useAtom(sessionAtom);
  const activeParticipant = session.participants[session.activeParticipantIndex];

  const handleReady = () => {
    setSession({ ...session, screen: 'VOTING' });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] px-4 bg-black/40 backdrop-blur-sm z-50 fixed inset-0">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <h2 className="text-2xl text-white/70 mb-4 tracking-widest uppercase">Pass the device to</h2>
        <motion.h1 
          className="text-5xl sm:text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-12 drop-shadow-[0_0_30px_rgba(129,140,248,0.5)] break-words max-w-full px-2"
          initial={{ y: 20 }}
          animate={{ y: 0 }}
        >
          {activeParticipant}
        </motion.h1>

        <motion.button
          onClick={handleReady}
          className="px-8 py-4 sm:px-12 sm:py-6 bg-white text-slate-900 text-lg sm:text-xl font-bold rounded-full shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] transition-all max-w-[90vw]"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: ["0px 0px 20px rgba(255,255,255,0.2)", "0px 0px 40px rgba(255,255,255,0.5)", "0px 0px 20px rgba(255,255,255,0.2)"],
          }}
          transition={{
            boxShadow: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          I'm Ready to Swipe
        </motion.button>
      </motion.div>
    </div>
  );
}
