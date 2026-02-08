
import React from 'react';

export const ChefAvatar: React.FC = () => {
  return (
    <div className="fixed bottom-0 right-4 md:right-20 w-48 md:w-80 z-10 pointer-events-none select-none animate-float">
      {/* Visual representation of a generic sweet romance anime heroine aesthetic */}
      <img 
        src="https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=1287&auto=format&fit=crop" 
        alt="Anime Heroine Sakura-chan"
        className="w-full h-auto rounded-t-full object-cover shadow-[0_0_30px_rgba(0,0,0,0.8)] border-4 border-pink-900/30"
        style={{ maskImage: 'linear-gradient(to top, transparent 5%, black 20%)' }}
      />
      <div className="absolute -top-10 -left-10 p-4 rounded-2xl rounded-bl-none shadow-2xl border border-pink-500/30 glass-dark animate-bounce">
        <p className="text-pink-300 font-bold text-sm md:text-base drop-shadow-sm">Senpai, this recipe is going to be SUGOI! ✨</p>
      </div>
    </div>
  );
};
