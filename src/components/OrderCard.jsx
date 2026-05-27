import { Minus, Plus, Trash2, Clock } from 'lucide-react';

function formatTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}

function getElapsedMinutes(isoString) {
  const created = new Date(isoString);
  const now = new Date();
  return Math.floor((now - created) / 60000);
}

export default function OrderCard({
  order,
  items,
  showStatus = true,
  showActions = true,
  onStatusChange,
  onQuantityChange,
  onRemoveItem,
  statusColors,
  statusLabels,
}) {
  const elapsedMinutes = getElapsedMinutes(order.createdAt);

  return (
    <div className={`
      bg-restaurant-card rounded-xl overflow-hidden border-2
      transition-all duration-300
      ${statusColors?.[order.status] || 'border-restaurant-border'}
    `}>
      <div className={`
        px-4 py-3 flex justify-between items-center
        ${statusColors?.[order.status]?.replace('border-', 'bg-') || 'bg-restaurant-border'}
      `}>
        <div className="flex items-center gap-3">
          <span className="font-display text-xl font-bold">Mesa {order.tableNumber}</span>
          {showStatus && (
            <span className={`
              px-2 py-1 rounded-full text-xs font-semibold uppercase
              ${statusLabels?.[order.status] || ''}
            `}>
              {order.status.replace('_', ' ')}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-restaurant-textMuted">
          <Clock size={16} />
          <span className="text-sm">{formatTime(order.createdAt)}</span>
          {elapsedMinutes > 0 && (
            <span className="text-xs bg-restaurant-bg px-2 py-1 rounded-full">
              {elapsedMinutes} min
            </span>
          )}
        </div>
      </div>

      <div className="p-4">
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={`${item.menuItemId}-${index}`} className="flex items-start gap-2">
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-medium">{item.quantity}x</span>
                  <span>{item.name}</span>
                </div>
                {item.notes && (
                  <p className="text-sm text-restaurant-accent italic ml-6">
                    {item.notes}
                  </p>
                )}
                <p className="text-sm text-restaurant-textMuted ml-6">
                  ${(item.unitPrice * item.quantity).toFixed(2)}
                </p>
              </div>

              {showActions && (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onQuantityChange?.(item.menuItemId, item.notes, item.quantity - 1)}
                    className="p-1 hover:bg-restaurant-border rounded transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => onQuantityChange?.(item.menuItemId, item.notes, item.quantity + 1)}
                    className="p-1 hover:bg-restaurant-border rounded transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    onClick={() => onRemoveItem?.(item.menuItemId, item.notes)}
                    className="p-1 hover:bg-red-600 rounded transition-colors ml-1"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-4 pt-4 border-t border-restaurant-border flex justify-between items-center">
          <span className="font-bold text-lg">
            Total: ${items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0).toFixed(2)}
          </span>

          {showActions && onStatusChange && (
            <div className="flex gap-2">
              {order.status === 'pending' && (
                <button
                  onClick={() => onStatusChange(order.id, 'in_progress')}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-500 rounded-lg
                    font-semibold transition-colors"
                >
                  En Preparación
                </button>
              )}
              {order.status === 'in_progress' && (
                <button
                  onClick={() => onStatusChange(order.id, 'ready')}
                  className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg
                    font-semibold transition-colors"
                >
                  Listo para Servir
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
