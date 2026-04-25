import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAtom } from 'jotai';
import { GENRE_MAP, OMDB_API_KEY, setGenreAndDeckAtom } from '../store/atom';
import { Film } from 'lucide-react';

const GENRE_GIFS = {
  Action: '/genregifs/action.gif',
  "Sci-Fi": '/genregifs/scifigif.gif',
  Horror: '/genregifs/horror.gif',
  Comedy: '/genregifs/comedy.gif',
  Drama: '/genregifs/drama.gif',
  Romance: '/genregifs/romance.gif',
  "Rom-Coms": '/genregifs/romcoms.gif'
};

export default function GenreScreen() {
  const [, setGenreAndDeck] = useAtom(setGenreAndDeckAtom);
  const [loading, setLoading] = useState(false);
  const [loadingGenre, setLoadingGenre] = useState('');

  const handleGenreSelect = async (genre) => {
    setLoading(true);
    setLoadingGenre(genre);

    const seedTitles = GENRE_MAP[genre];
    
    // Fetch all movies concurrently
    const promises = seedTitles.map(async (title) => {
      try {
        const response = await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${OMDB_API_KEY}`);
        const data = await response.json();
        
        if (data.Response === "True" && data.Poster !== "N/A") {
          return {
            id: data.imdbID,
            title: data.Title,
            year: data.Year,
            genre: data.Genre,
            posterUrl: data.Poster,
            description: data.Plot, // mapped to plot
            rating: data.imdbRating
          };
        }
        return null;
      } catch (error) {
        console.error(`Failed to fetch ${title}`, error);
        return null;
      }
    });

    const results = await Promise.all(promises);
    const validDeck = results.filter(movie => movie !== null);

    // Minor artificial delay for the smooth loader
    setTimeout(() => {
      setGenreAndDeck({ genre, deck: validDeck });
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] px-4 py-8 relative">
      {/* Video Background */}
      <div className="fixed inset-0 -z-10 bg-black pointer-events-none">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-90"
        >
          <source src="/genreselectionvideo.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/50 via-transparent to-slate-950/50" />
      </div>

      <AnimatePresence mode="wait">
        {!loading ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="w-full max-w-2xl"
          >
            <div className="text-center mb-10">
              <h2 className="text-4xl font-extrabold text-white tracking-tight mb-2">Choose the Vibe</h2>
              <p className="text-white/60">What are we in the mood for?</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {Object.keys(GENRE_MAP).map((genre) => (
                <motion.button
                  key={genre}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleGenreSelect(genre)}
                  className="flex flex-col items-center justify-center p-6 bg-white/5 hover:bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl transition-colors shadow-xl group"
                >
                  <img 
                    src={GENRE_GIFS[genre]} 
                    alt={genre} 
                    className="w-16 h-16 mb-3 object-cover rounded-xl shadow-lg group-hover:scale-110 transition-transform" 
                  />
                  <span className="text-lg font-bold text-white/90">{genre}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="loader"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="mb-8"
            >
              <Film size={80} className="text-indigo-400 drop-shadow-[0_0_30px_rgba(129,140,248,0.8)]" />
            </motion.div>
            <h2 className="text-3xl font-black text-white mb-2 animate-pulse">Curating {loadingGenre}...</h2>
            <p className="text-white/60">Fetching the best picks</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
