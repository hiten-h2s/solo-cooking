import { GoogleGenAI, Type } from '@google/genai';
import { Recipe, UserPreferences } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateSoloRecipe(prefs: UserPreferences): Promise<Recipe> {
  const prompt = `
    Generate a delicious, easy-to-follow recipe perfectly portioned for ONE person.
    
    Available Ingredients: ${prefs.ingredients.length > 0 ? prefs.ingredients.join(', ') : 'Any standard pantry ingredients'}
    Time Available: ${prefs.timeAvailable}
    Dietary Restrictions: ${prefs.dietaryRestrictions.length > 0 ? prefs.dietaryRestrictions.join(', ') : 'None'}
    Cuisine Preference: ${prefs.cuisinePreference || 'Any'}
    
    The recipe should primarily use the available ingredients, but can include basic pantry staples (oil, salt, pepper, basic spices, etc.).
    Ensure the portions are strictly for one person to avoid food waste.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'Name of the dish' },
          description: { type: Type.STRING, description: 'Short appetizing description' },
          prepTime: { type: Type.STRING, description: 'Preparation time (e.g., "10 mins")' },
          cookTime: { type: Type.STRING, description: 'Cooking time (e.g., "15 mins")' },
          ingredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'List of ingredients with precise measurements for ONE person'
          },
          instructions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Step-by-step cooking instructions'
          },
          tips: { type: Type.STRING, description: 'Optional cooking tips or substitutions' }
        },
        required: ['title', 'description', 'prepTime', 'cookTime', 'ingredients', 'instructions']
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error('Failed to generate recipe');
  }

  return JSON.parse(text) as Recipe;
}
