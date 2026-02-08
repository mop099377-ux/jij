
import React from 'react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  onClose: () => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onClose }) => {
  return (
    <div className="w-full max-w-4xl glass-dark text-white rounded-3xl p-6 md:p-10 shadow-2xl relative animate-in fade-in zoom-in duration-500 max-h-[85vh] overflow-y-auto scroll-hide">
      <button 
        onClick={onClose}
        className="absolute top-4 right-6 text-pink-300 hover:text-white transition-colors text-2xl"
      >
        ✕
      </button>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-pink-500/80 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              {recipe.difficulty}
            </span>
            <span className="text-pink-300 text-sm">Prep: {recipe.prepTime} • Cook: {recipe.cookTime}</span>
          </div>
          <h2 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-indigo-200">
            {recipe.name}
          </h2>
          <p className="italic text-gray-300 mb-8 leading-relaxed">
            "{recipe.description}"
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="glass p-3 rounded-xl text-center">
              <div className="text-xs text-pink-300 uppercase">Servings</div>
              <div className="text-xl font-bold">{recipe.servings}</div>
            </div>
            <div className="glass p-3 rounded-xl text-center">
              <div className="text-xs text-pink-300 uppercase">Calories</div>
              <div className="text-xl font-bold">{recipe.calories || '---'}</div>
            </div>
            <div className="glass p-3 rounded-xl text-center">
              <div className="text-xs text-pink-300 uppercase">Time</div>
              <div className="text-xl font-bold">{parseInt(recipe.prepTime) + parseInt(recipe.cookTime)}m</div>
            </div>
            <div className="glass p-3 rounded-xl text-center">
              <div className="text-xs text-pink-300 uppercase">Skill</div>
              <div className="text-xl font-bold">Chef</div>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span className="text-pink-400">✧</span> Ingredients
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {recipe.ingredients.map((ing, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-white/5 p-3 rounded-lg border border-white/10">
                <span className="text-pink-400 font-bold">•</span>
                <span className="text-sm">{ing}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span className="text-pink-400">✧</span> Preparation
          </h3>
          <div className="space-y-6">
            {recipe.instructions.map((step, idx) => (
              <div key={idx} className="flex gap-4 group">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-500/30 flex items-center justify-center font-bold text-pink-300 group-hover:bg-pink-500 group-hover:text-white transition-all">
                  {idx + 1}
                </div>
                <p className="text-gray-200 text-sm md:text-base leading-relaxed pt-1">
                  {step}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-10 p-6 rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-600/20 border border-pink-400/20 text-center">
            <p className="text-pink-100 font-medium mb-2">Itadakimasu!</p>
            <p className="text-xs text-pink-300 italic opacity-80">Don't forget to take a photo of your masterpiece! 📸</p>
          </div>
        </div>
      </div>
    </div>
  );
};
