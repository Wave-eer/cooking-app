export interface Recipe {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  videoUrl: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  cuisine: string;
  dietaryTags: string[];
  rating: number;
  totalRatings: number;
  ingredients: Ingredient[];
  steps: RecipeStep[];
  chef: {
    name: string;
    avatar: string;
  };
}

export interface Ingredient {
  id: string;
  name: string;
  amount: string;
  unit: string;
}

export interface RecipeStep {
  id: string;
  stepNumber: number;
  instruction: string;
  videoUrl?: string;
  duration?: number;
  temperature?: string;
  tips?: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  amount: string;
  unit: string;
  recipeTitle: string;
  isCompleted: boolean;
}