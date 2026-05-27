import { useState } from 'react';
import { RestaurantProvider, useRestaurant } from './context/RestaurantContext';
import WaiterView from './views/WaiterView';
import KitchenView from './views/KitchenView';
import CashierView from './views/CashierView';
import Dashboard from './views/Dashboard';
import Toast from './components/Toast';
import { UtensilsCrossed, ChefHat, DollarSign, BarChart3 } from 'lucide-react';

const navItems = [
  { id: 'waiter', label: 'Nueva Orden', icon: UtensilsCrossed },
  { id: 'kitchen', label: 'Comandas', icon: ChefHat },
  { id: 'cashier', label: 'Facturación', icon: DollarSign },
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
];

function Navigation({ activeView, onViewChange }) {
  return (
    <nav className="bg-restaurant-card border-b border-restaurant-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-restaurant-accent rounded-lg flex items-center justify-center">
              <span className="text-2xl">🍽️</span>
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-restaurant-accent">
                El Bistro
              </h1>
              <p className="text-xs text-restaurant-textMuted">Sistema de Órdenes</p>
            </div>
          </div>

          <div className="flex gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg font-medium
                    transition-all duration-200
                    ${activeView === item.id
                      ? 'bg-restaurant-accent text-restaurant-bg'
                      : 'text-restaurant-text hover:bg-restaurant-border'
                    }
                  `}
                >
                  <Icon size={20} />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

function MainContent({ activeView }) {
  switch (activeView) {
    case 'waiter':
      return <WaiterView />;
    case 'kitchen':
      return <KitchenView />;
    case 'cashier':
      return <CashierView />;
    case 'dashboard':
      return <Dashboard />;
    default:
      return <WaiterView />;
  }
}

function AppContent() {
  const { state, dispatch } = useRestaurant();
  const [activeView, setActiveView] = useState('waiter');

  const handleViewChange = (viewId) => {
    setActiveView(viewId);
    dispatch({ type: 'SET_VIEW', payload: viewId });
  };

  return (
    <div className="min-h-screen bg-restaurant-bg text-restaurant-text font-body">
      <Navigation activeView={activeView} onViewChange={handleViewChange} />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <MainContent activeView={activeView} />
      </main>
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <RestaurantProvider>
      <AppContent />
    </RestaurantProvider>
  );
}
