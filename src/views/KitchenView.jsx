import { useRestaurant, ORDER_STATUS } from '../context/RestaurantContext';
import OrderCard from '../components/OrderCard';
import { ChefHat, Clock } from 'lucide-react';

const statusColors = {
  [ORDER_STATUS.PENDING]: 'border-yellow-500 bg-yellow-500/10',
  [ORDER_STATUS.IN_PROGRESS]: 'border-orange-500 bg-orange-500/10',
  [ORDER_STATUS.READY]: 'border-green-500 bg-green-500/10',
};

const statusLabels = {
  [ORDER_STATUS.PENDING]: 'bg-yellow-500 text-yellow-900',
  [ORDER_STATUS.IN_PROGRESS]: 'bg-orange-500 text-orange-900',
  [ORDER_STATUS.READY]: 'bg-green-500 text-green-900',
};

export default function KitchenView() {
  const { orders, dispatch, addToast } = useRestaurant();

  const activeOrders = orders
    .filter(order => order.status !== ORDER_STATUS.BILLED)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

  const pendingOrders = activeOrders.filter(o => o.status === ORDER_STATUS.PENDING);
  const inProgressOrders = activeOrders.filter(o => o.status === ORDER_STATUS.IN_PROGRESS);
  const readyOrders = activeOrders.filter(o => o.status === ORDER_STATUS.READY);

  const handleStatusChange = (orderId, newStatus) => {
    dispatch({
      type: 'UPDATE_ORDER_STATUS',
      payload: { orderId, status: newStatus },
    });

    if (newStatus === ORDER_STATUS.IN_PROGRESS) {
      addToast('La orden está en preparación', 'notification');
    } else if (newStatus === ORDER_STATUS.READY) {
      addToast('Orden lista para servir!', 'success');
    }
  };

  const handleQuantityChange = () => {};

  const handleRemoveItem = () => {};

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <ChefHat size={32} className="text-restaurant-accent" />
        <h1 className="font-display text-3xl font-bold text-restaurant-accent">
          Cocina - Comandas
        </h1>
      </div>

      {activeOrders.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-restaurant-textMuted">
          <Clock size={64} className="mb-4 opacity-50" />
          <p className="text-xl">No hay órdenes pendientes</p>
          <p className="text-sm mt-2">Las nuevas órdenes aparecerán aquí</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-8">
          {pendingOrders.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-yellow-500 mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></span>
                Pendientes ({pendingOrders.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pendingOrders.map(order => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    items={order.items}
                    showStatus={true}
                    showActions={true}
                    onStatusChange={handleStatusChange}
                    onQuantityChange={handleQuantityChange}
                    onRemoveItem={handleRemoveItem}
                    statusColors={statusColors}
                    statusLabels={statusLabels}
                  />
                ))}
              </div>
            </section>
          )}

          {inProgressOrders.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-orange-500 mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></span>
                En Preparación ({inProgressOrders.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {inProgressOrders.map(order => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    items={order.items}
                    showStatus={true}
                    showActions={true}
                    onStatusChange={handleStatusChange}
                    onQuantityChange={handleQuantityChange}
                    onRemoveItem={handleRemoveItem}
                    statusColors={statusColors}
                    statusLabels={statusLabels}
                  />
                ))}
              </div>
            </section>
          )}

          {readyOrders.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-green-500 mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                Listas para Servir ({readyOrders.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {readyOrders.map(order => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    items={order.items}
                    showStatus={true}
                    showActions={false}
                    statusColors={statusColors}
                    statusLabels={statusLabels}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
