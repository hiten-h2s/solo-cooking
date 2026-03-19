import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Clock, Utensils, Leaf, X, Plus, Sparkles, Loader2 } from 'lucide-react';
import { UserPreferences } from '../types';

interface RecipeFormProps {
  onSubmit: (prefs: UserPreferences) => void;
  isLoading: boolean;
}

const TIME_OPTIONS = ['15 mins', '30 mins', '45 mins', '1 hour+'];
const DIET_OPTIONS = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Keto', 'Low Carb', 'Dairy-Free'];
const CUISINE_OPTIONS = ['Any', 'Italian', 'Mexican', 'Asian', 'Mediterranean', 'American', 'Indian'];

export function RecipeForm({ onSubmit, isLoading }: RecipeFormProps) {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [currentIngredient, setCurrentIngredient] = useState('');
  const [timeAvailable, setTimeAvailable] = useState('30 mins');
  const [dietaryRestrictions, setDietaryRestrictions] = useState<string[]>([]);
  const [cuisinePreference, setCuisinePreference] = useState('Any');

  const handleAddIngredient = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ((e.type === 'keydown' && (e as React.KeyboardEvent).key === 'Enter') || e.type === 'click') {
      e.preventDefault();
      if (currentIngredient.trim() && !ingredients.includes(currentIngredient.trim())) {
        setIngredients([...ingredients, currentIngredient.trim()]);
        setCurrentIngredient('');
      }
    }
  };

  const removeIngredient = (ing: string) => {
    setIngredients(ingredients.filter(i => i !== ing));
  };

  const toggleDiet = (diet: string) => {
    if (dietaryRestrictions.includes(diet)) {
      setDietaryRestrictions(dietaryRestrictions.filter(d => d !== diet));
    } else {
      setDietaryRestrictions([...dietaryRestrictions, diet]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ingredients,
      timeAvailable,
      dietaryRestrictions,
      cuisinePreference
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 md:p-8"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
          <ChefHat size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-stone-800 tracking-tight">What's in your kitchen?</h2>
          <p className="text-stone-500 text-sm mt-1">Tell us what you have, we'll tell you what to make.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Ingredients */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-stone-700 flex items-center gap-2">
            <Utensils size={16} className="text-stone-400" />
            Ingredients on hand
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={currentIngredient}
              onChange={(e) => setCurrentIngredient(e.target.value)}
              onKeyDown={handleAddIngredient}
              placeholder="e.g. chicken breast, rice, broccoli..."
              className="flex-1 px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-stone-50/50"
            />
            <button
              type="button"
              onClick={handleAddIngredient}
              className="px-4 py-3 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
          
          <AnimatePresence>
            {ingredients.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-wrap gap-2 pt-2"
              >
                {ingredients.map(ing => (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    key={ing}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 text-orange-700 rounded-lg text-sm font-medium border border-orange-100"
                  >
                    {ing}
                    <button
                      type="button"
                      onClick={() => removeIngredient(ing)}
                      className="hover:bg-orange-200 rounded-full p-0.5 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </motion.span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Time & Cuisine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-stone-700 flex items-center gap-2">
              <Clock size={16} className="text-stone-400" />
              Time available
            </label>
            <select
              value={timeAvailable}
              onChange={(e) => setTimeAvailable(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-stone-50/50 appearance-none"
            >
              {TIME_OPTIONS.map(time => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-stone-700 flex items-center gap-2">
              <ChefHat size={16} className="text-stone-400" />
              Cuisine vibe
            </label>
            <select
              value={cuisinePreference}
              onChange={(e) => setCuisinePreference(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all bg-stone-50/50 appearance-none"
            >
              {CUISINE_OPTIONS.map(cuisine => (
                <option key={cuisine} value={cuisine}>{cuisine}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Dietary Restrictions */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-stone-700 flex items-center gap-2">
            <Leaf size={16} className="text-stone-400" />
            Dietary preferences
          </label>
          <div className="flex flex-wrap gap-2">
            {DIET_OPTIONS.map(diet => (
              <button
                key={diet}
                type="button"
                onClick={() => toggleDiet(diet)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                  dietaryRestrictions.includes(diet)
                    ? 'bg-green-50 border-green-200 text-green-700'
                    : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300 hover:bg-stone-50'
                }`}
              >
                {diet}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || ingredients.length === 0}
          className="w-full py-4 bg-stone-900 text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-stone-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Crafting your recipe...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Solo Recipe
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}
