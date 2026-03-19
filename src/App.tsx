import React, { useState } from 'react';
import { RecipeForm } from './components/RecipeForm';
import { RecipeDisplay } from './components/RecipeDisplay';
import { Recipe, UserPreferences } from './types';
import { generateSoloRecipe } from './services/gemini';
import { UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRecipe = async (prefs: UserPreferences) => {
    setIsLoading(true);
    setError(null);
    try {
      const generatedRecipe = await generateSoloRecipe(prefs);
      setRecipe(generatedRecipe);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Failed to generate recipe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5F2] font-sans selection:bg-orange-200 selection:text-orange-900">
      {/* Navbar */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-stone-900">
            <div className="bg-orange-500 text-white p-1.5 rounded-lg">
              <UtensilsCrossed size={20} />
            </div>
            <span className="font-serif text-xl font-semibold tracking-tight">SoloChef</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        <AnimatePresence mode="wait">
          {!recipe ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">Cooking for one, made easy.</h1>
                <p className="text-lg text-stone-600 max-w-lg mx-auto">
                  Stop scaling down recipes and eating leftovers for days. Get perfectly portioned meals based on what you already have.
                </p>
              </div>
              <RecipeForm onSubmit={handleGenerateRecipe} isLoading={isLoading} />
            </motion.div>
          ) : (
            <motion.div
              key="recipe"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <RecipeDisplay recipe={recipe} onReset={() => setRecipe(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
