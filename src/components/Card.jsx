import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, useAnimation } from 'framer-motion';
// import useSound from 'use-sound'; // Let's try not to use useSound if we don't have assets yet, or just mock it.

const SWIPE_THRESHOLD = 150;
const LOVE_THRESHOLD = -150;

export default function Card({ movie, onVote, isTop, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const controls = useAnimation();
  
  // Rotating the card based on x drag
  const rotate = useTransform(x, [-300, 300], [-15, 15]);
  // Scaling based on y drag (Up = scale up slightly)
  const scale = useTransform(y, [0, -300], [1, 1.1]);
  
  // Opacities for the sentiment badges
  const nopeOpacity = useTransform(x, [-100, -200], [0, 1]);
  const yesOpacity = useTransform(x, [100, 200], [0, 1]);
  const loveOpacity = useTransform(y, [-50, -150], [0, 1]);

  // Derived scale to create a stack effect for cards underneath
  const baseScale = isTop ? 1 : 1 - (index * 0.05);
  const yOffset = isTop ? 0 : index * 20;

  const handleDragEnd = async (event, info) => {
    const offset = info.offset;
    const velocity = info.velocity;

    // Love (Up)
    if (offset.y < LOVE_THRESHOLD || velocity.y < -800) {
      await controls.start({ y: -1000, scale: 1.2, transition: { duration: 0.3 } });
      onVote(movie.id, 3); // Love
    } 
    // Yes (Right)
    else if (offset.x > SWIPE_THRESHOLD || velocity.x > 800) {
      await controls.start({ x: 1000, transition: { duration: 0.3 } });
      onVote(movie.id, 1); // Yes
    } 
    // No (Left)
    else if (offset.x < -SWIPE_THRESHOLD || velocity.x < -800) {
      await controls.start({ x: -1000, transition: { duration: 0.3 } });
      onVote(movie.id, 0); // No
    } 
    // Snap back
    else {
      controls.start({ x: 0, y: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } });
    }
  };

  return (
    <motion.div
      className="absolute w-full h-full max-w-sm max-h-[65vh] sm:max-h-[600px] origin-bottom shadow-2xl rounded-3xl overflow-hidden bg-white/10 backdrop-blur-md border border-white/20"
      style={{
        x,
        y,
        rotate,
        scale: isTop ? scale : baseScale,
        y: isTop ? y : yOffset,
        zIndex: 10 - index
      }}
      drag={isTop}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      animate={controls}
      whileTap={{ cursor: 'grabbing' }}
    >
      <img 
        src={movie.posterUrl} 
        alt={movie.title}
        onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1000&auto=format&fit=crop"; }}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        draggable="false"
      />
      
      {/* Gradient overlay for text */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none" />

      {/* Badges */}
      {isTop && (
        <>
          <motion.div style={{ opacity: nopeOpacity }} className="absolute top-8 right-8 border-4 border-red-500 rounded-lg px-4 py-2 rotate-12 bg-black/40 backdrop-blur-sm pointer-events-none">
            <span className="text-red-500 font-bold text-4xl tracking-widest uppercase">Nope</span>
          </motion.div>
          <motion.div style={{ opacity: yesOpacity }} className="absolute top-8 left-8 border-4 border-emerald-500 rounded-lg px-4 py-2 -rotate-12 bg-black/40 backdrop-blur-sm pointer-events-none">
            <span className="text-emerald-500 font-bold text-4xl tracking-widest uppercase">Yes</span>
          </motion.div>
          <motion.div style={{ opacity: loveOpacity }} className="absolute bottom-32 left-1/2 -translate-x-1/2 border-4 border-sky-500 rounded-lg px-6 py-3 bg-black/40 backdrop-blur-sm pointer-events-none">
            <span className="text-sky-500 font-bold text-4xl tracking-widest uppercase">Love</span>
          </motion.div>
        </>
      )}

      {/* Movie Info */}
      <div className="absolute bottom-0 inset-x-0 p-6 pointer-events-none">
        <h2 className="text-3xl font-extrabold text-white mb-1 leading-tight drop-shadow-md">
          {movie.title} <span className="text-xl font-medium text-white/70">({movie.year})</span>
        </h2>
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
            {movie.genre}
          </span>
          {movie.rating && movie.rating !== 'N/A' && (
            <span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-xs font-semibold tracking-wider backdrop-blur-md flex items-center gap-1">
              ⭐ {movie.rating}
            </span>
          )}
        </div>
        <p className="text-sm text-white/80 line-clamp-3 leading-relaxed">
          {movie.description}
        </p>
      </div>
    </motion.div>
  );
}
