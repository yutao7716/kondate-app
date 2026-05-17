import { useState, useEffect, useCallback } from 'react';
import { WeekPlan, DayMenu, Recipe, ShoppingItem, UserProfile } from '../types';
import { RECIPES, getSeason } from '../data/recipes';

const STORAGE_KEY = 'kondate_app_data';

interface AppState {
  weekPlans: WeekPlan[];
  shoppingList: ShoppingItem[];
  profile: UserProfile;
}

const defaultProfile: UserProfile = {
  familySize: 3,
  hasChildren: false,
  childrenAges: [],
  allergies: [],
  dislikedIngredients: [],
  preferredCuisines: ['和食', '洋食'],
  cookingTimeLimit: 30,
};

const getMonday = (date: Date): string => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return d.toISOString().split('T')[0];
};

const getDatesForWeek = (mondayStr: string): string[] => {
  const dates: string[] = [];
  const monday = new Date(mondayStr);
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
};

const pickRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export const useMealPlanner = () => {
  const [weekPlans, setWeekPlans] = useState<WeekPlan[]>([]);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [currentWeekStart, setCurrentWeekStart] = useState<string>(() => getMonday(new Date()));

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data: AppState = JSON.parse(saved);
        setWeekPlans(data.weekPlans || []);
        setShoppingList(data.shoppingList || []);
        setProfile(data.profile || defaultProfile);
      } catch (e) {
        console.error('Failed to load saved data', e);
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    const data: AppState = { weekPlans, shoppingList, profile };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [weekPlans, shoppingList, profile]);

  const getCurrentWeekPlan = useCallback((): WeekPlan | undefined => {
    return weekPlans.find(wp => wp.weekStart === currentWeekStart);
  }, [weekPlans, currentWeekStart]);

  const suggestWeekMenu = useCallback(() => {
    const season = getSeason();
    const dates = getDatesForWeek(currentWeekStart);

    // Get recently used recipe IDs to avoid repetition
    const recentIds = new Set<string>();
    weekPlans.slice(-2).forEach(wp => {
      wp.days.forEach(d => {
        if (d.main) recentIds.add(d.main.id);
        if (d.side) recentIds.add(d.side.id);
        if (d.soup) recentIds.add(d.soup.id);
      });
    });

    const seasonalMains = RECIPES.filter(
      r => r.category === 'main' && r.seasons.includes(season) && !recentIds.has(r.id)
    );
    const allMains = RECIPES.filter(r => r.category === 'main');
    const sides = RECIPES.filter(r => r.category === 'side' && r.seasons.includes(season));
    const soups = RECIPES.filter(r => r.category === 'soup');

    const mains = seasonalMains.length >= 7 ? seasonalMains : allMains;

    const days: DayMenu[] = dates.map(date => ({
      date,
      main: pickRandom(mains),
      side: pickRandom(sides.length > 0 ? sides : RECIPES.filter(r => r.category === 'side')),
      soup: pickRandom(soups),
    }));

    const newPlan: WeekPlan = { weekStart: currentWeekStart, days };

    setWeekPlans(prev => {
      const filtered = prev.filter(wp => wp.weekStart !== currentWeekStart);
      return [...filtered, newPlan];
    });
  }, [currentWeekStart, weekPlans]);

  const updateDayMenu = useCallback((date: string, updates: Partial<DayMenu>) => {
    setWeekPlans(prev => prev.map(wp => {
      if (wp.weekStart !== currentWeekStart) return wp;
      return {
        ...wp,
        days: wp.days.map(d => d.date === date ? { ...d, ...updates } : d),
      };
    }));
  }, [currentWeekStart]);

  const replaceRecipe = useCallback((date: string, category: 'main' | 'side' | 'soup') => {
    const season = getSeason();
    const candidates = RECIPES.filter(r => r.category === category && r.seasons.includes(season));
    const pool = candidates.length > 0 ? candidates : RECIPES.filter(r => r.category === category);
    const newRecipe = pickRandom(pool);
    updateDayMenu(date, { [category]: newRecipe });
  }, [updateDayMenu]);

  const generateShoppingList = useCallback(() => {
    const plan = getCurrentWeekPlan();
    if (!plan) return;

    const itemMap = new Map<string, ShoppingItem>();

    plan.days.forEach(day => {
      [day.main, day.side, day.soup].forEach(recipe => {
        if (!recipe) return;
        recipe.ingredients.forEach(ing => {
          const key = ing.name;
          if (!itemMap.has(key)) {
            itemMap.set(key, {
              ...ing,
              id: `${recipe.id}-${ing.id}`,
              recipeName: recipe.name,
              checked: false,
            });
          }
        });
      });
    });

    setShoppingList(Array.from(itemMap.values()));
  }, [getCurrentWeekPlan]);

  const toggleShoppingItem = useCallback((itemId: string) => {
    setShoppingList(prev =>
      prev.map(item => item.id === itemId ? { ...item, checked: !item.checked } : item)
    );
  }, []);

  const toggleIngredientSelected = useCallback((itemId: string) => {
    setShoppingList(prev =>
      prev.map(item => item.id === itemId ? { ...item, selected: !item.selected } : item)
    );
  }, []);

  const addIngredientToList = useCallback((item: ShoppingItem) => {
    setShoppingList(prev => {
      if (prev.find(i => i.name === item.name)) return prev;
      return [...prev, { ...item, checked: false }];
    });
  }, []);

  const clearShoppingList = useCallback(() => setShoppingList([]), []);

  const rateDay = useCallback((date: string, rating: number) => {
    updateDayMenu(date, { rating });
  }, [updateDayMenu]);

  return {
    weekPlans,
    currentWeekStart,
    setCurrentWeekStart,
    shoppingList,
    profile,
    setProfile,
    getCurrentWeekPlan,
    suggestWeekMenu,
    updateDayMenu,
    replaceRecipe,
    generateShoppingList,
    toggleShoppingItem,
    toggleIngredientSelected,
    addIngredientToList,
    clearShoppingList,
    rateDay,
    getMonday,
    getDatesForWeek,
  };
};
