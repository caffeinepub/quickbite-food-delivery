import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Category, MENU_ITEMS } from '../data/menuItems';
import { MenuItem } from '../data/menuItems';
import { CategoryTabs } from '../components/CategoryTabs';
import { FoodCard } from '../components/FoodCard';

interface MenuPageProps {
  onAddItem: (item: MenuItem) => void;
  onIncreaseItem: (itemId: string) => void;
  onDecreaseItem: (itemId: string) => void;
  getItemQuantity: (itemId: string) => number;
}

export function MenuPage({ onAddItem, onIncreaseItem, onDecreaseItem, getItemQuantity }: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <CategoryTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Search bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search for food..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-2xl pl-11 pr-10 py-3 text-sm font-semibold text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-yellow-100 shadow-card transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Section title */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-bold text-gray-900 text-xl">
            {activeCategory === 'All' ? '🍽️ All Items' : `${activeCategory}`}
          </h2>
          <span className="text-gray-500 text-sm font-semibold">
            {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-heading font-bold text-gray-700 text-xl mb-2">No items found</h3>
            <p className="text-gray-500 text-sm">
              {searchQuery
                ? `No results for "${searchQuery}" — try a different keyword`
                : 'Try a different category'}
            </p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 px-5 py-2 bg-brand-primary text-gray-900 font-semibold rounded-full text-sm hover:bg-brand-dark hover:text-white transition-colors"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredItems.map(item => (
              <FoodCard
                key={item.id}
                item={item}
                quantity={getItemQuantity(item.id)}
                onAdd={onAddItem}
                onIncrease={onIncreaseItem}
                onDecrease={onDecreaseItem}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
