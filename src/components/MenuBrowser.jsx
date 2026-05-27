import { useState } from 'react';
import { menuItems, CATEGORIES, CATEGORY_LABELS, CATEGORY_ICONS } from '../data/menuItems';
import { useRestaurant } from '../context/RestaurantContext';
import { Plus, Minus, Trash2, Soup, UtensilsCrossed, GlassWater, Cake, ShoppingCart } from 'lucide-react';

const categoryIcons = {
  [CATEGORIES.ENTRADAS]: Soup,
  [CATEGORIES.PLATOS]: UtensilsCrossed,
  [CATEGORIES.BEBIDAS]: GlassWater,
  [CATEGORIES.POSTRES]: Cake,
};

export default function MenuBrowser({ onAddToOrder, orderItems }) {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES.ENTRADAS);
  const [notes, setNotes] = useState({});

  const categories = Object.values(CATEGORIES);
  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  const getItemQuantity = (itemId) => {
    const item = orderItems.find(i => i.menuItemId === itemId);
    return item ? item.quantity : 0;
  };

  const handleNotesChange = (itemId, value) => {
    setNotes(prev => ({ ...prev, [itemId]: value }));
  };

  const handleAdd = (item) => {
    onAddToOrder({
      menuItemId: item.id,
      name: item.name,
      unitPrice: item.price,
      notes: notes[item.id] || '',
    });
    setNotes(prev => ({ ...prev, [item.id]: '' }));
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {categories.map((category) => {
          const Icon = categoryIcons[category];
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap
                transition-all duration-200
                ${activeCategory === category
                  ? 'bg-restaurant-accent text-restaurant-bg'
                  : 'bg-restaurant-card text-restaurant-text hover:bg-restaurant-border'
                }
              `}
            >
              <Icon size={18} />
              {CATEGORY_LABELS[category]}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredItems.map((item) => {
            const quantity = getItemQuantity(item.id);

            return (
              <div
                key={item.id}
                className="bg-restaurant-card rounded-xl p-4 border border-restaurant-border
                  hover:border-restaurant-accent transition-all duration-200"
              >
                <div className="flex items-start gap-3">
                  <div className="text-4xl">{item.emoji}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-restaurant-text">{item.name}</h3>
                    <p className="text-restaurant-accent font-bold">${item.price.toFixed(2)}</p>
                  </div>
                </div>

                {quantity > 0 && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-restaurant-textMuted">
                    <ShoppingCart size={14} />
                    <span>{quantity} en orden</span>
                  </div>
                )}

                <div className="mt-3">
                  <input
                    type="text"
                    placeholder="Notas (ej: sin cebolla)"
                    value={notes[item.id] || ''}
                    onChange={(e) => handleNotesChange(item.id, e.target.value)}
                    className="w-full px-3 py-2 bg-restaurant-bg rounded-lg text-sm
                      border border-restaurant-border text-restaurant-text
                      placeholder:text-restaurant-textMuted
                      focus:outline-none focus:border-restaurant-accent"
                  />
                </div>

                <button
                  onClick={() => handleAdd(item)}
                  className="mt-3 w-full py-2 bg-restaurant-accent hover:bg-restaurant-accentHover
                    text-restaurant-bg font-semibold rounded-lg transition-colors
                    flex items-center justify-center gap-2"
                >
                  <Plus size={18} />
                  Agregar
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
