import { atom } from 'jotai';

export const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY || '881b7037'; // Fallback just in case

export const GENRE_MAP = {
  Action: ["Die Hard", "Mad Max: Fury Road", "The Matrix", "Terminator 2: Judgment Day", "Gladiator", "The Dark Knight", "Inception", "John Wick", "Avengers: Endgame", "Lethal Weapon", "Speed", "Aliens", "Predator", "Jurassic Park", "Mission: Impossible - Fallout"],
  "Sci-Fi": ["Blade Runner", "Star Wars", "Interstellar", "The Matrix", "Alien", "2001: A Space Odyssey", "Back to the Future", "E.T. the Extra-Terrestrial", "Dune", "Arrival", "The Terminator", "Jurassic Park", "Avatar", "Inception", "Minority Report"],
  Horror: ["The Shining", "The Exorcist", "A Nightmare on Elm Street", "Halloween", "Psycho", "The Thing", "Get Out", "Hereditary", "Alien", "Scream", "The Conjuring", "It", "A Quiet Place", "The Ring", "The Texas Chain Saw Massacre"],
  Comedy: ["Superbad", "Step Brothers", "Anchorman", "The Hangover", "Dumb and Dumber", "Monty Python and the Holy Grail", "Ghostbusters", "Groundhog Day", "Bridesmaids", "Mean Girls", "Shaun of the Dead", "Hot Fuzz", "Tropic Thunder", "Zoolander", "Super Troopers"],
  Drama: ["The Godfather", "The Shawshank Redemption", "Schindler's List", "Forrest Gump", "Fight Club", "Goodfellas", "Pulp Fiction", "12 Angry Men", "The Green Mile", "Titanic", "The Social Network", "Whiplash", "There Will Be Blood", "No Country for Old Men", "Parasite"],
  Romance: ["Titanic", "The Notebook", "Pride & Prejudice", "La La Land", "A Walk to Remember", "Before Sunrise", "Casablanca", "Dirty Dancing", "Ghost", "A Star is Born", "Brokeback Mountain", "The Fault in Our Stars", "Romeo + Juliet", "Me Before You", "Call Me by Your Name"],
  "Rom-Coms": ["When Harry Met Sally...", "Notting Hill", "10 Things I Hate About You", "Crazy Rich Asians", "The Proposal", "Love Actually", "Crazy, Stupid, Love.", "Clueless", "500 Days of Summer", "Hitch", "How to Lose a Guy in 10 Days", "Jerry Maguire", "Bridget Jones's Diary", "My Big Fat Greek Wedding", "You've Got Mail"]
};

// Global State
export const sessionAtom = atom({
  participants: [],
  activeParticipantIndex: 0,
  masterDeck: [], // Starts empty, populated after genre selection
  selectedGenre: null,
  votes: {}, // { participantName: { movieId: score } }
  screen: 'REGISTRATION' // REGISTRATION, GENRE_SELECTION, HANDOFF, VOTING, REVEAL
});

// Helper derived atoms/actions
export const addParticipantsAtom = atom(
  null,
  (get, set, participants) => {
    const current = get(sessionAtom);
    const initialVotes = {};
    participants.forEach(p => {
      initialVotes[p] = {};
    });
    
    set(sessionAtom, {
      ...current,
      participants,
      votes: initialVotes,
      screen: 'GENRE_SELECTION' // Go to genre selection next
    });
  }
);

export const setGenreAndDeckAtom = atom(
  null,
  (get, set, { genre, deck }) => {
    const current = get(sessionAtom);
    set(sessionAtom, {
      ...current,
      selectedGenre: genre,
      masterDeck: deck,
      screen: 'HANDOFF' // Go to handoff after fetching
    });
  }
);

export const recordVoteAtom = atom(
  null,
  (get, set, { movieId, score }) => {
    const session = get(sessionAtom);
    const { participants, activeParticipantIndex, votes } = session;
    const activeParticipant = participants[activeParticipantIndex];

    const updatedVotes = {
      ...votes,
      [activeParticipant]: {
        ...votes[activeParticipant],
        [movieId]: score
      }
    };

    set(sessionAtom, {
      ...session,
      votes: updatedVotes
    });
  }
);

export const nextParticipantAtom = atom(
  null,
  (get, set) => {
    const session = get(sessionAtom);
    const isLast = session.activeParticipantIndex >= session.participants.length - 1;
    
    if (isLast) {
      set(sessionAtom, { ...session, screen: 'REVEAL' });
    } else {
      set(sessionAtom, { 
        ...session, 
        activeParticipantIndex: session.activeParticipantIndex + 1,
        screen: 'HANDOFF'
      });
    }
  }
);

export const triggerRematchAtom = atom(
  null,
  (get, set, winnerId) => {
    const session = get(sessionAtom);
    const newDeck = session.masterDeck.filter(m => m.id !== winnerId);
    
    const initialVotes = {};
    session.participants.forEach(p => {
      initialVotes[p] = {};
    });

    set(sessionAtom, {
      ...session,
      masterDeck: newDeck,
      votes: initialVotes,
      activeParticipantIndex: 0,
      screen: 'HANDOFF'
    });
  }
);
