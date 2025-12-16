import React, { useState } from 'react';
import { Plus, Minus, ChevronLeft } from 'lucide-react';

const MacroTracker = () => {
  const [macros, setMacros] = useState({
    carbs: 50,
    protein: 20,
    fat: 30,
  });

  const TOTAL_CALORIES = 2500;
  const CALORIES_PER_GRAM = { carbs: 4, protein: 4, fat: 9 };

  // Calculate grams from percentage
  const calculateGrams = (percent, type) => {
    const calories = (percent / 100) * TOTAL_CALORIES;
    return Math.round(calories / CALORIES_PER_GRAM[type]);
  };

  // Auto-balancing: redistribute percentage changes
  const updateMacro = (key, delta) => {
    setMacros((prev) => {
      let newValue = prev[key] + delta;

      // Constrain to valid range
      newValue = Math.max(0, Math.min(100, newValue));
      const actualDelta = newValue - prev[key];

      if (actualDelta === 0) return prev; // No change needed

      const otherKeys = Object.keys(prev).filter(k => k !== key);
      const updated = { ...prev, [key]: newValue };

      // Distribute change proportionally to other macros
      const otherTotal = otherKeys.reduce((sum, k) => sum + prev[k], 0);

      if (otherTotal > 0) {
        otherKeys.forEach(otherKey => {
          const proportion = prev[otherKey] / otherTotal;
          updated[otherKey] = Math.max(0, prev[otherKey] - (actualDelta * proportion));
        });
      } else {
        // Edge case: distribute evenly if others are zero
        const split = -actualDelta / otherKeys.length;
        otherKeys.forEach(k => updated[k] = split);
      }

      // Ensure exact 100% (handle floating point errors)
      const total = Object.values(updated).reduce((sum, val) => sum + val, 0);
      const diff = 100 - total;
      if (Math.abs(diff) > 0.001) {
        updated[otherKeys[0]] += diff;
      }

      return updated;
    });
  };

  // SVG Donut Chart Configuration
  const radius = 36;
  const circumference = 2 * Math.PI * radius;

  const getArcData = () => {
    const carbSweep = (macros.carbs / 100) * circumference;
    const proteinSweep = (macros.protein / 100) * circumference;
    const fatSweep = (macros.fat / 100) * circumference;

    return [
      {
        key: 'carbs',
        strokeDasharray: `${carbSweep} ${circumference}`,
        strokeDashoffset: 0,
        color: '#76B15F'
      },
      {
        key: 'protein',
        strokeDasharray: `${proteinSweep} ${circumference}`,
        strokeDashoffset: -carbSweep,
        color: '#E8833A'
      },
      {
        key: 'fat',
        strokeDasharray: `${fatSweep} ${circumference}`,
        strokeDashoffset: -(carbSweep + proteinSweep),
        color: '#4A80F0'
      }
    ];
  };

  const arcs = getArcData();

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen p-6 font-sans">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors">
          <ChevronLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-800">
          Edit Nutrition Goals
        </h1>
        <div className="w-10" /> {/* Spacer for center alignment */}
      </div>

      {/* Chart Card */}
      <div className="bg-white rounded-3xl p-8 shadow-sm mb-6">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Balanced</h2>
        <div className="relative w-48 h-48 mx-auto">
          <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full">
            {arcs.map((arc) => (
              <circle
                key={arc.key}
                cx="50"
                cy="50"
                r={radius}
                fill="transparent"
                stroke={arc.color}
                strokeWidth="8"
                strokeDasharray={arc.strokeDasharray}
                strokeDashoffset={arc.strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-300 ease-out"
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-800">100%</span>
          </div>
        </div>
      </div>

      {/* Sliders Card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm space-y-8">
        <MacroSlider
          label="Carbs"
          value={macros.carbs}
          grams={calculateGrams(macros.carbs, 'carbs')}
          color="bg-green-500"
          onUpdate={(d) => updateMacro('carbs', d)}
        />

        <MacroSlider
          label="Protein"
          value={macros.protein}
          grams={calculateGrams(macros.protein, 'protein')}
          color="bg-orange-500"
          onUpdate={(d) => updateMacro('protein', d)}
        />

        <MacroSlider
          label="Fat"
          value={macros.fat}
          grams={calculateGrams(macros.fat, 'fat')}
          color="bg-blue-500"
          onUpdate={(d) => updateMacro('fat', d)}
        />
      </div>

      {/* Total Calories Display */}
      <div className="mt-6 text-center">
        <span className="text-sm text-gray-500">
          Total Daily Goal: <span className="font-semibold text-gray-700">{TOTAL_CALORIES} kcal</span>
        </span>
      </div>
    </div>
  );
};

const MacroSlider = ({ label, value, grams, color, onUpdate }) => {
  const displayPercent = Math.round(value);

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <span className="font-bold text-gray-800 text-lg">{label}</span>
        <span className="text-gray-500 font-medium text-sm">
          {displayPercent}% • {grams}g
        </span>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onUpdate(-1)}
          className="p-2 bg-gray-100 rounded-lg text-gray-600 hover:bg-gray-200 active:bg-gray-300 transition-colors"
          aria-label={`Decrease ${label}`}
        >
          <Minus size={18} />
        </button>

        <div className="flex-1 h-2 bg-gray-100 rounded-full relative overflow-hidden">
          <div
            className={`h-full rounded-full ${color} transition-all duration-300 ease-out`}
            style={{ width: `${value}%` }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-4 border-white shadow-lg rounded-full transition-all duration-300 ease-out"
            style={{ left: `calc(${value}% - 12px)` }}
          />
        </div>

        <button
          onClick={() => onUpdate(1)}
          className="p-2 bg-gray-100 rounded-lg text-gray-600 hover:bg-gray-200 active:bg-gray-300 transition-colors"
          aria-label={`Increase ${label}`}
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
};

export default MacroTracker;
