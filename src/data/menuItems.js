export const CATEGORIES = {
  ENTRADAS: 'entradas',
  PLATOS: 'platos',
  BEBIDAS: 'bebidas',
  POSTRES: 'postres',
};

export const CATEGORY_LABELS = {
  [CATEGORIES.ENTRADAS]: 'Entradas',
  [CATEGORIES.PLATOS]: 'Platos Fuertes',
  [CATEGORIES.BEBIDAS]: 'Bebidas',
  [CATEGORIES.POSTRES]: 'Postres',
};

export const CATEGORY_ICONS = {
  [CATEGORIES.ENTRADAS]: 'Soup',
  [CATEGORIES.PLATOS]: 'UtensilsCrossed',
  [CATEGORIES.BEBIDAS]: 'GlassWater',
  [CATEGORIES.POSTRES]: 'Cake',
};

export const menuItems = [
  { id: 'e1', name: 'Sopa del día', category: CATEGORIES.ENTRADAS, price: 3.50, emoji: '🍲' },
  { id: 'e2', name: 'Ensalada César', category: CATEGORIES.ENTRADAS, price: 4.00, emoji: '🥗' },
  { id: 'e3', name: 'Pan con ajo', category: CATEGORIES.ENTRADAS, price: 2.50, emoji: '🥖' },

  { id: 'p1', name: 'Pollo a la plancha', category: CATEGORIES.PLATOS, price: 8.50, emoji: '🍗' },
  { id: 'p2', name: 'Pasta Alfredo', category: CATEGORIES.PLATOS, price: 7.00, emoji: '🍝' },
  { id: 'p3', name: 'Filete de res', category: CATEGORIES.PLATOS, price: 14.00, emoji: '🥩' },

  { id: 'b1', name: 'Agua', category: CATEGORIES.BEBIDAS, price: 1.00, emoji: '💧' },
  { id: 'b2', name: 'Refresco', category: CATEGORIES.BEBIDAS, price: 1.50, emoji: '🥤' },
  { id: 'b3', name: 'Jugo natural', category: CATEGORIES.BEBIDAS, price: 2.50, emoji: '🧃' },
  { id: 'b4', name: 'Cerveza', category: CATEGORIES.BEBIDAS, price: 3.00, emoji: '🍺' },

  { id: 'd1', name: 'Pastel de chocolate', category: CATEGORIES.POSTRES, price: 3.50, emoji: '🍫' },
  { id: 'd2', name: 'Flan', category: CATEGORIES.POSTRES, price: 2.50, emoji: '🍮' },
];

export const getMenuItemById = (id) => menuItems.find(item => item.id === id);

export const getMenuItemsByCategory = (category) => menuItems.filter(item => item.category === category);
