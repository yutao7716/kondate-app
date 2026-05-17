import { Recipe, Season } from '../types';

export const RECIPES: Recipe[] = [
  {
    id: 'r001',
    name: '鮭の塩焼き',
    category: 'main',
    cookingTime: 20,
    seasons: ['autumn', 'winter'],
    emoji: '🐟',
    calories: 320,
    ingredients: [
      { id: 'i001', name: '鮭', amount: '2', unit: '切れ', category: 'fish' },
      { id: 'i002', name: '塩', amount: '少々', unit: '', category: 'seasoning' },
      { id: 'i003', name: 'レモン', amount: '1/2', unit: '個', category: 'vegetable' },
    ],
  },
  {
    id: 'r002',
    name: '肉じゃが',
    category: 'main',
    cookingTime: 40,
    seasons: ['spring', 'winter'],
    emoji: '🥘',
    calories: 450,
    ingredients: [
      { id: 'i004', name: '牛薄切り肉', amount: '200', unit: 'g', category: 'meat' },
      { id: 'i005', name: 'じゃがいも', amount: '3', unit: '個', category: 'vegetable' },
      { id: 'i006', name: '玉ねぎ', amount: '1', unit: '個', category: 'vegetable' },
      { id: 'i007', name: 'にんじん', amount: '1', unit: '本', category: 'vegetable' },
      { id: 'i008', name: '醤油', amount: '大さじ3', unit: '', category: 'seasoning' },
      { id: 'i009', name: 'みりん', amount: '大さじ2', unit: '', category: 'seasoning' },
      { id: 'i010', name: '砂糖', amount: '大さじ1', unit: '', category: 'seasoning' },
    ],
  },
  {
    id: 'r003',
    name: '鶏の唐揚げ',
    category: 'main',
    cookingTime: 30,
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    emoji: '🍗',
    calories: 520,
    ingredients: [
      { id: 'i011', name: '鶏もも肉', amount: '300', unit: 'g', category: 'meat' },
      { id: 'i012', name: '醤油', amount: '大さじ2', unit: '', category: 'seasoning' },
      { id: 'i013', name: 'にんにく', amount: '1', unit: 'かけ', category: 'vegetable' },
      { id: 'i014', name: '片栗粉', amount: '大さじ3', unit: '', category: 'grain' },
      { id: 'i015', name: '揚げ油', amount: '適量', unit: '', category: 'seasoning' },
    ],
  },
  {
    id: 'r004',
    name: '豚の生姜焼き',
    category: 'main',
    cookingTime: 20,
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    emoji: '🥩',
    calories: 480,
    ingredients: [
      { id: 'i016', name: '豚ロース薄切り', amount: '200', unit: 'g', category: 'meat' },
      { id: 'i017', name: '生姜', amount: '1', unit: 'かけ', category: 'vegetable' },
      { id: 'i018', name: '醤油', amount: '大さじ2', unit: '', category: 'seasoning' },
      { id: 'i019', name: 'みりん', amount: '大さじ1', unit: '', category: 'seasoning' },
      { id: 'i020', name: 'キャベツ', amount: '1/4', unit: '個', category: 'vegetable' },
    ],
  },
  {
    id: 'r005',
    name: 'ほうれん草のごま和え',
    category: 'side',
    cookingTime: 10,
    seasons: ['winter', 'spring'],
    emoji: '🥬',
    calories: 80,
    ingredients: [
      { id: 'i021', name: 'ほうれん草', amount: '1', unit: '束', category: 'vegetable' },
      { id: 'i022', name: 'すりごま', amount: '大さじ2', unit: '', category: 'seasoning' },
      { id: 'i023', name: '醤油', amount: '大さじ1', unit: '', category: 'seasoning' },
      { id: 'i024', name: '砂糖', amount: '小さじ1', unit: '', category: 'seasoning' },
    ],
  },
  {
    id: 'r006',
    name: 'きゅうりの浅漬け',
    category: 'side',
    cookingTime: 5,
    seasons: ['summer'],
    emoji: '🥒',
    calories: 30,
    ingredients: [
      { id: 'i025', name: 'きゅうり', amount: '2', unit: '本', category: 'vegetable' },
      { id: 'i026', name: '塩', amount: '小さじ1', unit: '', category: 'seasoning' },
      { id: 'i027', name: '昆布', amount: '5', unit: 'cm', category: 'other' },
    ],
  },
  {
    id: 'r007',
    name: '味噌汁（豆腐・わかめ）',
    category: 'soup',
    cookingTime: 10,
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    emoji: '🍵',
    calories: 60,
    ingredients: [
      { id: 'i028', name: '豆腐', amount: '1/2', unit: '丁', category: 'other' },
      { id: 'i029', name: 'わかめ', amount: '大さじ1', unit: '', category: 'other' },
      { id: 'i030', name: '味噌', amount: '大さじ2', unit: '', category: 'seasoning' },
      { id: 'i031', name: 'だし', amount: '400', unit: 'ml', category: 'seasoning' },
    ],
  },
  {
    id: 'r008',
    name: 'トマトと卵の炒め物',
    category: 'main',
    cookingTime: 15,
    seasons: ['summer'],
    emoji: '🍅',
    calories: 220,
    ingredients: [
      { id: 'i032', name: 'トマト', amount: '2', unit: '個', category: 'vegetable' },
      { id: 'i033', name: '卵', amount: '3', unit: '個', category: 'dairy' },
      { id: 'i034', name: '塩', amount: '少々', unit: '', category: 'seasoning' },
      { id: 'i035', name: 'ごま油', amount: '大さじ1', unit: '', category: 'seasoning' },
    ],
  },
  {
    id: 'r009',
    name: 'かぼちゃの煮物',
    category: 'side',
    cookingTime: 25,
    seasons: ['autumn'],
    emoji: '🎃',
    calories: 120,
    ingredients: [
      { id: 'i036', name: 'かぼちゃ', amount: '1/4', unit: '個', category: 'vegetable' },
      { id: 'i037', name: '醤油', amount: '大さじ2', unit: '', category: 'seasoning' },
      { id: 'i038', name: 'みりん', amount: '大さじ2', unit: '', category: 'seasoning' },
      { id: 'i039', name: '砂糖', amount: '大さじ1', unit: '', category: 'seasoning' },
    ],
  },
  {
    id: 'r010',
    name: 'さつまいもの甘煮',
    category: 'side',
    cookingTime: 20,
    seasons: ['autumn', 'winter'],
    emoji: '🍠',
    calories: 150,
    ingredients: [
      { id: 'i040', name: 'さつまいも', amount: '1', unit: '本', category: 'vegetable' },
      { id: 'i041', name: '砂糖', amount: '大さじ2', unit: '', category: 'seasoning' },
      { id: 'i042', name: 'みりん', amount: '大さじ1', unit: '', category: 'seasoning' },
      { id: 'i043', name: '塩', amount: '少々', unit: '', category: 'seasoning' },
    ],
  },
  {
    id: 'r011',
    name: 'ブロッコリーのサラダ',
    category: 'salad',
    cookingTime: 10,
    seasons: ['winter', 'spring'],
    emoji: '🥦',
    calories: 70,
    ingredients: [
      { id: 'i044', name: 'ブロッコリー', amount: '1/2', unit: '株', category: 'vegetable' },
      { id: 'i045', name: 'コーン', amount: '大さじ2', unit: '', category: 'vegetable' },
      { id: 'i046', name: 'マヨネーズ', amount: '大さじ2', unit: '', category: 'seasoning' },
    ],
  },
  {
    id: 'r012',
    name: 'けんちん汁',
    category: 'soup',
    cookingTime: 30,
    seasons: ['autumn', 'winter'],
    emoji: '🍲',
    calories: 100,
    ingredients: [
      { id: 'i047', name: 'ごぼう', amount: '1/2', unit: '本', category: 'vegetable' },
      { id: 'i048', name: 'にんじん', amount: '1/2', unit: '本', category: 'vegetable' },
      { id: 'i049', name: '大根', amount: '3', unit: 'cm', category: 'vegetable' },
      { id: 'i050', name: '豆腐', amount: '1/4', unit: '丁', category: 'other' },
      { id: 'i051', name: '味噌', amount: '大さじ2', unit: '', category: 'seasoning' },
    ],
  },
];

export const getSeason = (): Season => {
  const month = new Date().getMonth() + 1;
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
};

export const SEASON_LABELS: Record<Season, string> = {
  spring: '春',
  summer: '夏',
  autumn: '秋',
  winter: '冬',
};

export const CATEGORY_LABELS: Record<string, string> = {
  meat: '🥩 肉類',
  fish: '🐟 魚介類',
  vegetable: '🥦 野菜',
  dairy: '🥛 乳製品・卵',
  grain: '🌾 穀物・粉類',
  seasoning: '🧂 調味料',
  other: '📦 その他',
};
