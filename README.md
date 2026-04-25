# 🎬 Vote & Swipe: The Cinematic Movie Decider
# url: voteandswipe-86biydo1v-aryamore641-gmailcoms-projects.vercel.app
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)](https://www.framer.com/motion/)

**Vote & Swipe** is a premium, mobile-optimized, multiplayer "Tinder-for-movies" web application designed to solve the age-old question: *"What are we watching tonight?"*

With a stunning **Netflix-style animated UI**, fluid swipe gestures, and dynamic background scoring, you and your friends can seamlessly vote on live-fetched movies. The app aggregates the votes and presents a spectacular **animated podium** of the group's top choices!

---

## ✨ Features

- **📺 Cinematic UI/UX:** A breathtaking animated background grid of movie posters, interactive glowing borders, and glassmorphism elements.
- **👯‍♂️ Multi-Participant Support:** Add up to 5 friends locally, pass the device around, and let everyone build their consensus.
- **🍿 Tinder-Style Swiping:** 
  - **Swipe Right:** *Yes!* (1 point)
  - **Swipe Left:** *Nope* (0 points)
  - **Swipe Up:** *Love!* (3 points)
- **🎵 Immersive Audio:** Genre-specific dynamic background music that loops perfectly to set the mood while you swipe.
- **🏆 The Reveal Podium:** At the end of the session, an animated 3D confetti podium reveals the 1st, 2nd, and 3rd place consensus choices, alongside a detailed vote breakdown matrix.
- **🔄 Smart Rematch:** Didn't like the winner? Hit *Rematch*, and the app automatically removes the previous winner and resets the session for round two.
- **📱 100% Mobile Optimized:** Tailored exclusively for all viewport sizes with responsive typography, smart aspect ratios, and fluid gestures.

---

## 🛠️ Tech Stack

- **Frontend Framework:** React 18 + Vite
- **Styling:** Tailwind CSS v4
- **State Management:** Jotai (Atomic, lightweight state)
- **Animations:** Framer Motion (Fluid gestures, layout animations), Canvas Confetti
- **Components:** React-Bits (Interactive `BorderGlow` beams), Lucide-React (Icons)
- **Data Source:** OMDb API (Live movie fetching & posters)

---

## 🚀 Quick Start (Local Development)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/movieswipe.git
cd movieswipe
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Duplicate the `.env.example` file and rename it to `.env`:
```bash
cp .env.example .env
```
Inside `.env`, add your free OMDb API key (Get one at [omdbapi.com](http://www.omdbapi.com/)):
```env
VITE_OMDB_API_KEY=your_api_key_here
```

### 4. Run the Dev Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

---

## 🌍 Deployment Guide

This project is perfectly configured to be deployed on **Render**, **Vercel**, or **GitHub Pages**.

### Deploying to Render
1. Push this repository to GitHub.
2. Go to [Render](https://render.com/) and create a new **Static Site**.
3. Connect your GitHub repository.
4. Set the build parameters:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
5. **Crucial:** Go to the "Environment" tab on Render and add your `VITE_OMDB_API_KEY` with your actual API key.
6. Click **Save & Deploy**.

### Deploying to Vercel
1. Push this repository to GitHub.
2. Log into [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your `movieswipe` repository.
4. Open the **Environment Variables** section and add `VITE_OMDB_API_KEY`.
5. Click **Deploy**. Vercel will automatically detect Vite and configure the rest!

---

## 📂 Project Structure Overview
- `/src/components`: Reusable UI pieces (`Card.jsx`, `CardStack.jsx`, `NetflixBackground.jsx`, `BorderGlow.jsx`).
- `/src/screens`: The main app states (`Registration`, `Genre`, `Handoff`, `Voting`, `Reveal`).
- `/src/store`: Jotai global state definitions (`atom.js`).
- `/public`: Static assets including animated `genregifs`, looping `genremusic`, and backgrounds.

---

## 📄 License
This project is licensed under the MIT License - feel free to fork it, modify it, and use it for your own hackathons!
