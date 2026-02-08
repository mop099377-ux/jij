
import React, { useState, useEffect, useRef } from 'react';
import { ChefAvatar } from './components/ChefAvatar';
import { RecipeCard } from './components/RecipeCard';
import { getRecipeFromAI, findMusicID } from './services/geminiService';
import { AppState, Recipe } from './types';

const PLAYLIST = [
  { id: 'D3i0b2UuH50', title: 'Midnight Lofi', artist: 'Sakura Selection' },
  { id: 'K6_mS_F92iI', title: 'Gata Only', artist: 'FloyyMenor' },
  { id: 'I_mOqC7U8F0', title: 'Apaga el Cel', artist: 'FloyyMenor' },
  { id: '7_W0u_pP1W4', title: 'Peligrosa', artist: 'FloyyMenor' },
  { id: 'v_Xj5L_nO7w', title: 'De Aquí No Sales', artist: 'FloyyMenor' },
];

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('home');
  const [query, setQuery] = useState('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Music States
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMusicLoading, setIsMusicLoading] = useState(false);
  const [currentVideoId, setCurrentVideoId] = useState(PLAYLIST[0].id);
  const [currentSongTitle, setCurrentSongTitle] = useState(PLAYLIST[0].title);
  const [vibeSearchQuery, setVibeSearchQuery] = useState('');
  const [isSearchingVibe, setIsSearchingVibe] = useState(false);
  const [customId, setCustomId] = useState('');
  
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const petalsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (petalsRef.current) {
      petalsRef.current.innerHTML = '';
      for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'sakura-petal';
        const size = Math.random() * 8 + 4;
        const duration = Math.random() * 12 + 6;
        const delay = Math.random() * 10;
        const left = Math.random() * 100;
        p.style.width = `${size}px`;
        p.style.height = `${size * 1.5}px`;
        p.style.left = `${left}%`;
        p.style.animationDuration = `${duration}s`;
        p.style.animationDelay = `${delay}s`;
        const colors = ['#ff85a1', '#ff5c8d', '#ff0055', '#fb6f92'];
        p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        petalsRef.current.appendChild(p);
      }
    }
  }, []);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;
    setIsLoading(true);
    setError(null);
    setAppState('searching');
    try {
      const result = await getRecipeFromAI(query);
      setRecipe(result);
      setAppState('recipe-view');
    } catch (err: any) {
      setError(err.message || 'The night has clouded our vision... Try again, Senpai?');
      setAppState('home');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVibeSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vibeSearchQuery.trim()) return;

    setIsSearchingVibe(true);
    setIsMusicLoading(true);
    try {
      const result = await findMusicID(vibeSearchQuery);
      setCurrentVideoId(result.id);
      setCurrentSongTitle(result.title);
      setVibeSearchQuery('');
      // Trigger playing immediately after search
      setIsMusicPlaying(true);
    } catch (err) {
      console.error("Vibe search failed", err);
    } finally {
      setIsSearchingVibe(false);
      setIsMusicLoading(false);
      setShowPlaylist(false);
    }
  };

  const applyCustomSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customId.trim()) return;
    
    let id = customId.trim();
    if (id.includes('v=')) {
      id = id.split('v=')[1].split('&')[0];
    } else if (id.includes('youtu.be/')) {
      id = id.split('youtu.be/')[1].split('?')[0];
    }
    
    setCurrentVideoId(id);
    setCurrentSongTitle("Custom Track");
    setCustomId('');
    setIsMusicPlaying(true); // Force play
    setShowPlaylist(false);
  };

  const handleReset = () => {
    setAppState('home');
    setRecipe(null);
    setQuery('');
    setError(null);
  };

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4 anime-bg">
      <div ref={petalsRef} className="fixed inset-0 pointer-events-none z-10" />
      <div className="fixed inset-0 bg-gradient-to-b from-black/60 via-transparent to-purple-900/40 pointer-events-none" />

      {/* Background Music Engine - Hidden but active */}
      {isMusicPlaying && (
        <div className="fixed top-[-1000px] left-[-1000px] pointer-events-none opacity-0">
          <iframe
            key={currentVideoId}
            width="560"
            height="315"
            src={`https://www.youtube-nocookie.com/embed/${currentVideoId}?autoplay=1&mute=0&controls=0&loop=1&playlist=${currentVideoId}&enablejsapi=1&origin=${window.location.origin}`}
            title="YouTube Player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          ></iframe>
        </div>
      )}

      {/* Help Modal */}
      {showHelp && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-dark max-w-lg w-full p-8 rounded-3xl border border-pink-500/50 animate-in fade-in zoom-in overflow-y-auto max-h-[90vh]">
            <h2 className="text-3xl font-black text-pink-400 mb-6 tracking-tighter uppercase italic border-b border-pink-500/20 pb-2">Mastering Sakura AI 🌸</h2>
            <div className="space-y-6 text-pink-100">
              <section>
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-pink-500 text-[10px] flex items-center justify-center">01</span>
                  Cooking with AI
                </h3>
                <p className="text-sm opacity-80 pl-8">Type any dish name into the box and press Cook! Sakura-chan will create a custom recipe for you.</p>
              </section>
              <section>
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-pink-500 text-[10px] flex items-center justify-center">02</span>
                  Vibe Searcher
                </h3>
                <p className="text-sm opacity-80 pl-8">Click the menu icon and type a song name like "Gata Only". If it doesn't play immediately, click the large <strong>PLAY</strong> button to tell your browser it's okay!</p>
              </section>
            </div>
            <button 
              onClick={() => setShowHelp(false)}
              className="mt-8 w-full py-4 bg-pink-500 hover:bg-pink-400 text-white font-black rounded-2xl transition-all active:scale-95"
            >
              GOT IT! ❤️
            </button>
          </div>
        </div>
      )}

      {/* Music Control Panel */}
      <div className="fixed top-6 right-6 z-[100] flex flex-col items-end gap-2">
        <div className="flex items-center gap-2">
           <button
            onClick={() => setShowPlaylist(!showPlaylist)}
            className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-pink-500/20 text-pink-300 transition-all border border-pink-500/20"
          >
            <span className="text-2xl">☰</span>
          </button>
          
          <button
            onClick={toggleMusic}
            className={`flex items-center gap-3 glass p-2 pr-6 rounded-full border border-pink-500/30 transition-all duration-300 ${isMusicPlaying ? 'bg-pink-500/20 shadow-[0_0_20px_rgba(236,72,153,0.3)]' : 'hover:bg-pink-500/10'}`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isMusicPlaying ? 'bg-pink-500 animate-pulse shadow-[0_0_15px_rgba(236,72,153,0.5)]' : 'bg-white/10'}`}>
              {isMusicPlaying ? (
                <div className="flex items-end gap-[2px] h-4">
                  <div className="w-[3px] bg-white animate-[music-bar_0.8s_infinite_ease-in-out]"></div>
                  <div className="w-[3px] bg-white animate-[music-bar_1.2s_infinite_ease-in-out_delay-100]"></div>
                  <div className="w-[3px] bg-white animate-[music-bar_1s_infinite_ease-in-out_delay-200]"></div>
                </div>
              ) : (
                <span className="text-pink-300 text-xl pl-1">▶</span>
              )}
            </div>
            <div className="text-left hidden md:block">
              <p className={`text-[10px] font-black uppercase tracking-widest ${isMusicPlaying ? 'text-pink-300' : 'text-gray-500'}`}>
                {isMusicPlaying ? 'Vibing Now' : 'Sound Muted'}
              </p>
              <p className="text-xs font-bold text-white truncate max-w-[150px]">
                {currentSongTitle}
              </p>
            </div>
          </button>
        </div>

        {showPlaylist && (
          <div className="glass-dark p-4 rounded-3xl border border-pink-500/30 w-72 animate-in slide-in-from-top-4 shadow-2xl">
            <h4 className="text-[10px] font-black text-pink-500 uppercase tracking-widest mb-3 px-2">Vibe Searcher (AI)</h4>
            <form onSubmit={handleVibeSearch} className="px-1 mb-4">
              <div className="relative">
                <input 
                  type="text"
                  placeholder="Search for any song..."
                  value={vibeSearchQuery}
                  onChange={(e) => setVibeSearchQuery(e.target.value)}
                  className="w-full bg-black/40 border border-pink-500/20 rounded-xl px-3 py-2 text-[10px] text-pink-100 focus:outline-none focus:border-pink-500"
                />
                <button 
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-pink-500/30 hover:bg-pink-500 text-white text-[10px] rounded-lg transition-all"
                >
                  {isSearchingVibe ? '...' : 'Find'}
                </button>
              </div>
            </form>

            <h4 className="text-[10px] font-black text-pink-500 uppercase tracking-widest mb-3 px-2">Add Custom ID</h4>
            <form onSubmit={applyCustomSong} className="px-1 mb-4">
               <div className="relative">
                <input 
                  type="text"
                  placeholder="Paste YouTube ID..."
                  value={customId}
                  onChange={(e) => setCustomId(e.target.value)}
                  className="w-full bg-black/40 border border-pink-500/20 rounded-xl px-3 py-2 text-[10px] text-pink-100 focus:outline-none focus:border-pink-500"
                />
                <button 
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-white/10 hover:bg-pink-500 text-white text-[10px] rounded-lg transition-all"
                >
                  Set
                </button>
              </div>
            </form>

            <h4 className="text-[10px] font-black text-pink-500 uppercase tracking-widest mb-3 px-2">Local Playlist</h4>
            <div className="space-y-1 max-h-48 overflow-y-auto scroll-hide">
              {PLAYLIST.map((song) => (
                <button
                  key={song.id}
                  onClick={() => { setCurrentVideoId(song.id); setCurrentSongTitle(song.title); setIsMusicPlaying(true); setShowPlaylist(false); }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all ${currentVideoId === song.id ? 'bg-pink-500 text-white' : 'hover:bg-white/5 text-pink-100'}`}
                >
                  {song.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="w-full max-w-5xl z-20 flex flex-col items-center justify-center min-h-[80vh]">
        
        {(appState === 'home' || appState === 'searching') && (
          <div className="text-center mb-12 animate-in slide-in-from-top duration-1000">
            <h1 className="text-6xl md:text-9xl font-black text-pink-500 mb-2 tracking-tighter drop-shadow-[0_0_20px_rgba(255,105,180,0.8)] select-none">
              SAKURA <span className="text-white">AI</span>
            </h1>
            <div className="flex items-center justify-center gap-4">
               <p className="text-pink-100 text-sm md:text-lg font-bold tracking-[0.2em] bg-black/40 px-8 py-2 rounded-full backdrop-blur-md border border-pink-500/30 inline-block uppercase italic">
                Midnight Kitchen 🌙
              </p>
              <button 
                onClick={() => setShowHelp(true)}
                className="w-10 h-10 rounded-full glass border border-pink-500/30 text-pink-300 font-bold hover:bg-pink-500/20 transition-all flex items-center justify-center shadow-lg"
              >
                ?
              </button>
            </div>
          </div>
        )}

        {appState === 'home' && (
          <div className="w-full max-w-xl glass p-8 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.7)] animate-in fade-in zoom-in duration-700 border border-white/10">
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What should we cook, Senpai?"
                  className="w-full bg-black/70 border-2 border-pink-900/50 rounded-2xl px-6 py-5 text-pink-100 placeholder:text-pink-900/40 focus:outline-none focus:border-pink-500 transition-all text-xl shadow-inner font-bold"
                />
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="absolute right-3 top-3 bottom-3 px-8 bg-gradient-to-r from-pink-600 to-purple-700 hover:from-pink-500 hover:to-purple-600 text-white rounded-xl font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 disabled:opacity-50 shadow-xl"
                >
                  Cook!
                </button>
              </div>
              
              <div className="flex flex-wrap gap-2 justify-center">
                {['Midnight Ramen', 'Gata Only Cake', 'Sakura Mochi', 'FloyyMenor Bento'].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => { setQuery(item); handleSearch(); }}
                    className="text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-full glass hover:bg-pink-500/40 hover:text-white text-pink-300 border border-pink-500/20 transition-all shadow-md active:scale-95"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </form>
            
            {/* Play Vibe Button (Visible only when muted) */}
            {!isMusicPlaying && (
              <div className="mt-8 pt-6 border-t border-white/5 text-center">
                <p className="text-[10px] font-bold text-pink-900 uppercase tracking-[0.2em] mb-3">Browser Muted the Sound</p>
                <button 
                  onClick={() => setIsMusicPlaying(true)}
                  className="px-6 py-3 bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 text-pink-400 font-black uppercase tracking-widest text-xs rounded-2xl transition-all hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto shadow-lg"
                >
                  <span className="text-xl">🔊</span> Unmute Vibe
                </button>
              </div>
            )}
            
            {error && <p className="mt-4 text-center text-red-400 font-bold bg-black/60 rounded-xl py-3 border border-red-500/20">{error}</p>}
          </div>
        )}

        {appState === 'searching' && (
          <div className="flex flex-col items-center gap-8 animate-pulse">
            <div className="relative">
              <div className="w-32 h-32 border-[12px] border-white/5 border-t-pink-500 rounded-full animate-spin shadow-[0_0_50px_rgba(255,105,180,0.6)]"></div>
              <div className="absolute inset-0 flex items-center justify-center text-pink-500 text-4xl animate-bounce">💖</div>
            </div>
            <div className="text-pink-300 text-3xl font-black tracking-[0.2em] text-center uppercase italic drop-shadow-2xl">
              Mixing the Magic...
            </div>
          </div>
        )}

        {appState === 'recipe-view' && recipe && (
          <RecipeCard recipe={recipe} onClose={handleReset} />
        )}

      </div>

      <ChefAvatar />

      <div className="fixed bottom-6 left-8 flex items-center gap-6 pointer-events-none opacity-40">
        <div className="text-white text-[10px] font-black tracking-[0.5em] uppercase">
          Sakura AI OS v3.1.0
        </div>
      </div>
      
      <style>{`
        @keyframes music-bar {
          0%, 100% { height: 4px; }
          50% { height: 14px; }
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
      `}</style>
    </div>
  );
};

export default App;
