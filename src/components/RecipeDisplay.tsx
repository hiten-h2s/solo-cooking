import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Recipe } from '../types';
import { Clock, Flame, ChevronRight, CheckCircle2, Circle, ArrowLeft, Play } from 'lucide-react';

interface RecipeDisplayProps {
  recipe: Recipe;
  onReset: () => void;
}

export function RecipeDisplay({ recipe, onReset }: RecipeDisplayProps) {
  const [cookingMode, setCookingMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStep = (index: number) => {
    if (completedSteps.includes(index)) {
      setCompletedSteps(completedSteps.filter(i => i !== index));
    } else {
      setCompletedSteps([...completedSteps, index]);
    }
  };

  if (cookingMode) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed inset-0 z-50 bg-stone-900 text-stone-100 flex flex-col"
      >
        <div className="p-6 border-b border-stone-800 flex items-center justify-between">
          <button 
            onClick={() => setCookingMode(false)}
            className="flex items-center gap-2 text-stone-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            Exit Cooking Mode
          </button>
          <div className="text-sm font-medium text-stone-500">
            Step {currentStep + 1} of {recipe.instructions.length}
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-3xl mx-auto w-full text-center">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">
              {recipe.instructions[currentStep]}
            </h2>
          </motion.div>
        </div>

        <div className="p-6 border-t border-stone-800 flex justify-between items-center max-w-3xl mx-auto w-full">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="px-6 py-3 rounded-xl font-medium text-stone-400 hover:bg-stone-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
          >
            Previous
          </button>
          
          <div className="flex gap-2">
            {recipe.instructions.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-2 h-2 rounded-full ${idx === currentStep ? 'bg-orange-500' : idx < currentStep ? 'bg-stone-600' : 'bg-stone-800'}`}
              />
            ))}
          </div>

          <button
            onClick={() => {
              if (currentStep === recipe.instructions.length - 1) {
                setCookingMode(false);
              } else {
                setCurrentStep(Math.min(recipe.instructions.length - 1, currentStep + 1));
              }
            }}
            className="px-6 py-3 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 transition-colors"
          >
            {currentStep === recipe.instructions.length - 1 ? 'Finish' : 'Next Step'}
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden"
    >
      {/* Header */}
      <div className="bg-stone-50 p-6 md:p-8 border-b border-stone-200">
        <button 
          onClick={onReset}
          className="text-sm font-medium text-stone-500 hover:text-stone-800 flex items-center gap-1 mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to ingredients
        </button>
        
        <h1 className="text-3xl md:text-4xl font-serif text-stone-900 mb-3">{recipe.title}</h1>
        <p className="text-stone-600 text-lg leading-relaxed mb-6">{recipe.description}</p>
        
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-stone-200 text-sm font-medium text-stone-700 shadow-sm">
            <Clock size={16} className="text-orange-500" />
            Prep: {recipe.prepTime}
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-stone-200 text-sm font-medium text-stone-700 shadow-sm">
            <Flame size={16} className="text-orange-500" />
            Cook: {recipe.cookTime}
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Ingredients */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-xl font-semibold text-stone-900 flex items-center gap-2">
            Ingredients
            <span className="text-xs font-normal bg-orange-100 text-orange-700 px-2 py-1 rounded-full">For 1</span>
          </h3>
          <ul className="space-y-3">
            {recipe.ingredients.map((ing, idx) => (
              <li key={idx} className="flex items-start gap-3 text-stone-700">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                <span className="leading-relaxed">{ing}</span>
              </li>
            ))}
          </ul>

          {recipe.tips && (
            <div className="mt-8 bg-amber-50 rounded-xl p-5 border border-amber-100">
              <h4 className="text-sm font-semibold text-amber-800 mb-2 uppercase tracking-wider">Chef's Tip</h4>
              <p className="text-sm text-amber-900 leading-relaxed">{recipe.tips}</p>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-semibold text-stone-900">Instructions</h3>
            <button 
              onClick={() => setCookingMode(true)}
              className="flex items-center gap-2 text-sm font-medium bg-stone-900 text-white px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors"
            >
              <Play size={16} />
              Cooking Mode
            </button>
          </div>
          
          <div className="space-y-4">
            {recipe.instructions.map((step, idx) => {
              const isCompleted = completedSteps.includes(idx);
              return (
                <div 
                  key={idx}
                  onClick={() => toggleStep(idx)}
                  className={`group flex gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                    isCompleted ? 'bg-stone-50 opacity-60' : 'hover:bg-stone-50 border border-transparent hover:border-stone-200'
                  }`}
                >
                  <button className="mt-0.5 shrink-0 text-stone-400 group-hover:text-orange-500 transition-colors">
                    {isCompleted ? <CheckCircle2 className="text-green-500" /> : <Circle />}
                  </button>
                  <div className="space-y-1">
                    <span className={`text-sm font-semibold uppercase tracking-wider ${isCompleted ? 'text-stone-400' : 'text-stone-500'}`}>
                      Step {idx + 1}
                    </span>
                    <p className={`leading-relaxed ${isCompleted ? 'text-stone-500 line-through decoration-stone-300' : 'text-stone-800'}`}>
                      {step}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
