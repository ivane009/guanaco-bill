import { useState } from 'react';
import { useRestaurant, TABLE_STATUS } from '../context/RestaurantContext';
import TableGrid from '../components/TableGrid';
import InvoiceModal from '../components/InvoiceModal';
import { Receipt, DollarSign } from 'lucide-react';

export default function CashierView() {
  const { tables, orders } = useRestaurant();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const readyToBillTables = tables.filter(
    table => table.status === TABLE_STATUS.READY_TO_BILL
  );

  const handleTableSelect = (table) => {
    if (table.status === TABLE_STATUS.READY_TO_BILL) {
      const order = orders.find(o => o.id === table.currentOrderId);
      setSelectedOrder(order);
    }
  };

  const handleCloseModal = () => {
    setSelectedOrder(null);
  };

  const getTableOrder = (tableId) => {
    const table = tables.find(t => t.id === tableId);
    return table ? orders.find(o => o.id === table.currentOrderId) : null;
  };

  const subtotal = selectedOrder
    ? selectedOrder.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
    : 0;

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <DollarSign size={32} className="text-restaurant-accent" />
        <h1 className="font-display text-3xl font-bold text-restaurant-accent">
          Facturación
        </h1>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold text-restaurant-textMuted mb-4">
          Mesas listas para facturar
        </h2>
        {readyToBillTables.length === 0 ? (
          <div className="bg-restaurant-card rounded-xl p-8 text-center text-restaurant-textMuted">
            <Receipt size={48} className="mx-auto mb-4 opacity-50" />
            <p>No hay mesas listas para facturar</p>
          </div>
        ) : (
          <TableGrid
            onTableSelect={handleTableSelect}
            showStatus={false}
          />
        )}
      </div>

      {readyToBillTables.length > 0 && (
        <div className="flex-1 bg-restaurant-card rounded-xl p-4 overflow-y-auto">
          <h2 className="text-xl font-bold mb-4">Resumen de Cuentas</h2>
          <div className="space-y-4">
            {readyToBillTables.map(table => {
              const order = getTableOrder(table.id);
              if (!order) return null;

              const tableSubtotal = order.items.reduce(
                (sum, item) => sum + item.unitPrice * item.quantity,
                0
              );

              return (
                <button
                  key={table.id}
                  onClick={() => handleTableSelect(table)}
                  className="w-full bg-restaurant-bg rounded-xl p-4 border border-restaurant-border
                    hover:border-restaurant-accent transition-all text-left
                    group"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-display text-2xl font-bold text-restaurant-accent">
                        Mesa {table.number}
                      </span>
                      <p className="text-restaurant-textMuted mt-1">
                        {order.items.length} items
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold">
                        ${tableSubtotal.toFixed(2)}
                      </span>
                      <p className="text-sm text-restaurant-accent group-hover:underline">
                        Ver factura →
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-restaurant-border">
                    <ul className="text-sm text-restaurant-textMuted space-y-1">
                      {order.items.map((item, index) => (
                        <li key={`${item.menuItemId}-${index}`} className="flex justify-between">
                          <span>{item.quantity}x {item.name}</span>
                          <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {selectedOrder && (
        <InvoiceModal order={selectedOrder} onClose={handleCloseModal} />
      )}
    </div>
  );
}
