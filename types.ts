
export interface Recipe {
  name: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  calories?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  recipe?: Recipe;
}

export type AppState = 'home' | 'searching' | 'recipe-view';
