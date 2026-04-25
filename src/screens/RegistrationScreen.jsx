import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAtom } from 'jotai';
import { addParticipantsAtom } from '../store/atom';
import { Plus, X, ArrowRight } from 'lucide-react';
import NetflixBackground from '../components/NetflixBackground';

export default function RegistrationScreen() {
  const [, setParticipantsState] = useAtom(addParticipantsAtom);
  const [names, setNames] = useState(['', '']); // Start with 2 empty fields

  const handleNameChange = (index, value) => {
    const newNames = [...names];
    newNames[index] = value;
    setNames(newNames);
  };

  const addNameField = () => {
    if (names.length < 5) setNames([...names, '']);
  };

  const removeNameField = (index) => {
    if (names.length > 2) {
      const newNames = names.filter((_, i) => i !== index);
      setNames(newNames);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validNames = names.filter(n => n.trim() !== '');
    if (validNames.length >= 2) {
      setParticipantsState(validNames);
    } else {
      alert("At least 2 names are required.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] px-4 py-12">
      <NetflixBackground />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl"
      >
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img src="/logo.png" alt="Vote & Swipe Logo" className="w-24 h-24 rounded-2xl shadow-[0_0_20px_rgba(129,140,248,0.4)]" />
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">Vote & Swipe</h1>
          <p className="text-white/60">Who's watching tonight?</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence>
            {names.map((name, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="relative"
              >
                <input
                  type="text"
                  value={name}
                  onChange={(e) => handleNameChange(index, e.target.value)}
                  placeholder={`Person ${index + 1}`}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  required={index < 2}
                />
                {names.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeNameField(index)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-red-400 transition-colors"
                  >
                    <X size={20} />
                  </button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {names.length < 5 && (
            <button
              type="button"
              onClick={addNameField}
              className="flex items-center justify-center w-full py-4 border-2 border-dashed border-white/10 rounded-xl text-white/50 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all"
            >
              <Plus size={20} className="mr-2" /> Add Person
            </button>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full mt-8 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-500/30 flex items-center justify-center transition-colors"
          >
            Start Voting <ArrowRight size={20} className="ml-2" />
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
