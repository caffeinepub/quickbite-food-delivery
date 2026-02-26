import React from 'react';
import { Category, CATEGORIES } from '../data/menuItems';

const CATEGORY_ICONS: Record<Category, string> = {
  All: '🍽️',
  Burgers: '🍔',
  Pizza: '🍕',
  Indian: '🍛',
  Chinese: '🥡',
  Desserts: '🍰',
  Drinks: '🥤',
};

interface CategoryTabsProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export function CategoryTabs({ activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="bg-white shadow-sm sticky top-[68px] z-30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                activeCategory === category
                  ? 'bg-brand-primary text-gray-900 shadow-btn'
                  : 'bg-gray-100 text-gray-600 hover:bg-yellow-50 hover:text-brand-dark'
              }`}
            >
              <span>{CATEGORY_ICONS[category]}</span>
              <span>{category}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
