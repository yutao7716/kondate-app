export type Season = 'spring' | 'summer' | 'autumn' | 'winter';
export type MealCategory = 'main' | 'side' | 'soup' | 'salad';
export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface Ingredient {
  id: string;
  name: string;
  amount: string;
  unit: string;
  category: 'meat' | 'fish' | 'vegetable' | 'dairy' | 'grain' | 'seasoning' | 'other';
  selected?: boolean;
}

export interface Recipe {
  id: string;
  name: string;
  category: MealCategory;
  cookingTime: number; // minutes
  seasons: Season[];
  ingredients: Ingredient[];
  emoji: string;
  calories: number;
  rating?: number; // 1-5
  notes?: string;
}

export interface DayMenu {
  date: string; // YYYY-MM-DD
  main?: Recipe;
  side?: Recipe;
  soup?: Recipe;
  rating?: number;
  notes?: string;
}

export interface WeekPlan {
  weekStart: string; // Monday YYYY-MM-DD
  days: DayMenu[];
}

export interface ShoppingItem extends Ingredient {
  recipeName: string;
  checked: boolean;
}

export interface UserProfile {
  familySize: number;
  hasChildren: boolean;
  childrenAges: number[];
  allergies: string[];
  dislikedIngredients: string[];
  preferredCuisines: string[];
  cookingTimeLimit: number; // minutes per weekday
}
