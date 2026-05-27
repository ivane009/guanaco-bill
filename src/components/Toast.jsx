import { useRestaurant } from '../context/RestaurantContext';
import { CheckCircle, Bell, Receipt, X } from 'lucide-react';

const toastIcons = {
  success: CheckCircle,
  notification: Bell,
  invoice: Receipt,
};

const toastColors = {
  success: 'bg-green-600',
  notification: 'bg-restaurant-accent',
  invoice: 'bg-blue-600',
};

export default function Toast() {
  const { toasts, dispatch } = useRestaurant();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => {
        const Icon = toastIcons[toast.toastType] || CheckCircle;
        const colorClass = toastColors[toast.toastType] || 'bg-green-600';

        return (
          <div
            key={toast.id}
            className={`${colorClass} text-white px-4 py-3 rounded-lg shadow-lg 
              flex items-center gap-3 min-w-[280px] max-w-[400px]
              animate-slide-in-right`}
          >
            <Icon size={20} />
            <span className="flex-1 font-medium">{toast.message}</span>
            <button
              onClick={() => dispatch({ type: 'REMOVE_TOAST', payload: toast.id })}
              className="hover:opacity-70 transition-opacity"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
