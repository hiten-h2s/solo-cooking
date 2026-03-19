export interface Recipe {
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  ingredients: string[];
  instructions: string[];
  tips?: string;
}

export interface UserPreferences {
  ingredients: string[];
  timeAvailable: string;
  dietaryRestrictions: string[];
  cuisinePreference: string;
}
