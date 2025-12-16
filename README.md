# Nutria Macro Tracker

A beautiful and interactive React component for tracking macronutrient goals with auto-balancing percentages and a responsive donut chart visualization.

## Features

- **Interactive Donut Chart**: Visual representation of macro distribution using SVG
- **Auto-Balancing**: Adjusting one macro automatically redistributes percentages across others
- **Real-time Calculations**: Instant conversion from percentages to grams based on calorie goals
- **Smooth Animations**: Fluid transitions when adjusting values
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Accessible**: Proper ARIA labels and keyboard navigation support

## Component Structure

### MacroTracker
The main component that manages state and renders the nutrition goals interface.

**Features:**
- Tracks carbs, protein, and fat percentages
- Calculates grams based on total calorie goals
- Auto-balances percentages to always equal 100%
- Displays interactive donut chart
- Provides increment/decrement controls

### MacroSlider
A reusable slider component for adjusting individual macros.

**Props:**
- `label`: Display name (e.g., "Carbs", "Protein", "Fat")
- `value`: Current percentage value
- `grams`: Calculated gram amount
- `color`: Tailwind CSS color class
- `onUpdate`: Callback function for value changes

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage

```jsx
import MacroTracker from './components/MacroTracker';

function App() {
  return <MacroTracker />;
}
```

## Customization

### Changing Total Calories
Edit the `TOTAL_CALORIES` constant in `MacroTracker.jsx`:

```jsx
const TOTAL_CALORIES = 2500; // Change to your desired value
```

### Modifying Calorie-per-Gram Values
Adjust the `CALORIES_PER_GRAM` object:

```jsx
const CALORIES_PER_GRAM = {
  carbs: 4,    // kcal per gram
  protein: 4,  // kcal per gram
  fat: 9       // kcal per gram
};
```

### Changing Colors
Update the color props in the component or modify the hex values in `getArcData()`:

```jsx
color: '#76B15F'  // Carbs (green)
color: '#E8833A'  // Protein (orange)
color: '#4A80F0'  // Fat (blue)
```

## Technologies

- **React 18**: Component architecture and state management
- **Lucide React**: Icon library (Plus, Minus, ChevronLeft)
- **Tailwind CSS**: Utility-first styling
- **Vite**: Build tool and development server

## How It Works

### Auto-Balancing Algorithm
When a macro is adjusted:
1. The new value is constrained between 0-100%
2. The delta is calculated
3. The change is distributed proportionally to other macros
4. Floating point errors are corrected to ensure exact 100%

### Donut Chart Rendering
- Uses SVG `<circle>` elements with `stroke-dasharray` and `stroke-dashoffset`
- Rotated -90° to start at the top
- Each arc is layered with proper offset calculations
- Smooth transitions via CSS

## Browser Support

- Modern browsers with ES6+ support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## License

MIT
