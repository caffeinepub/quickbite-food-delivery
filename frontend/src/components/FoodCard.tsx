import React from 'react';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { MenuItem } from '../data/menuItems';
import { StarRating } from './StarRating';
import { useRatings } from '../hooks/useRatings';

interface FoodCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: (item: MenuItem) => void;
  onIncrease: (itemId: string) => void;
  onDecrease: (itemId: string) => void;
}

export function FoodCard({ item, quantity, onAdd, onIncrease, onDecrease }: FoodCardProps) {
  const { submitRating, getRatingData } = useRatings();
  const { average, count } = getRatingData(item.id);

  return (
    <div className="bg-white rounded-2xl shadow-card card-hover overflow-hidden flex flex-col group">
      {/* Image */}
      <div className="relative overflow-hidden h-44">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {/* Calorie badge */}
        <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
          🔥 {item.calories} cal
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-heading font-bold text-gray-900 text-base leading-tight mb-0.5">
          {item.name}
        </h3>

        {/* Star Rating */}
        <StarRating
          itemId={item.id}
          average={average}
          count={count}
          onRate={submitRating}
        />

        <p className="text-gray-500 text-xs leading-relaxed mb-3 flex-1 line-clamp-2">
          {item.description}
        </p>

        {/* Price + Add to Cart */}
        <div className="flex items-center justify-between mt-auto">
          <span className="font-heading font-extrabold text-brand-dark text-lg">
            ₹{item.price}
          </span>

          {quantity === 0 ? (
            <button
              onClick={() => onAdd(item)}
              className="flex items-center gap-1.5 btn-primary-gradient text-brand-dark font-bold px-3 py-2 rounded-xl shadow-btn hover:shadow-btn-hover hover:scale-105 active:scale-95 transition-all duration-200 text-sm"
            >
              <ShoppingCart className="w-4 h-4" />
              Add
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-brand-warm border border-yellow-200 rounded-xl p-1">
              <button
                onClick={() => onDecrease(item.id)}
                className="w-7 h-7 rounded-lg bg-brand-primary text-brand-dark flex items-center justify-center hover:bg-brand-secondary transition-colors font-bold"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-black text-gray-900 text-sm w-5 text-center">
                {quantity}
              </span>
              <button
                onClick={() => onIncrease(item.id)}
                className="w-7 h-7 rounded-lg bg-brand-primary text-brand-dark flex items-center justify-center hover:bg-brand-secondary transition-colors font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
