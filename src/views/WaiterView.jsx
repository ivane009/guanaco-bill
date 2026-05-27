import { useState } from 'react';
import { useRestaurant, TABLE_STATUS } from '../context/RestaurantContext';
import TableGrid from '../components/TableGrid';
import MenuBrowser from '../components/MenuBrowser';
import { Send, ShoppingCart, Trash2, Minus, Plus } from 'lucide-react';

export default function WaiterView() {
  const { state, dispatch, addToast } = useRestaurant();
  const { tables, currentOrderItems, selectedTable } = state;
  const [itemNotes, setItemNotes] = useState({});

  const handleTableSelect = (table) => {
    if (table.status === TABLE_STATUS.FREE) {
      dispatch({ type: 'SELECT_TABLE', payload: table });
    }
  };

  const handleAddItem = (item) => {
    dispatch({
      type: 'ADD_ITEM_TO_ORDER',
      payload: {
        menuItemId: item.menuItemId,
        name: item.name,
        unitPrice: item.unitPrice,
        notes: item.notes || '',
      },
    });
  };

  const handleUpdateQuantity = (menuItemId, notes, quantity) => {
    dispatch({
      type: 'UPDATE_ITEM_QUANTITY',
      payload: { menuItemId, notes, quantity },
    });
  };

  const handleRemoveItem = (menuItemId, notes) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { menuItemId, notes } });
  };

  const handleClearOrder = () => {
    dispatch({ type: 'CLEAR_CURRENT_ORDER' });
    dispatch({ type: 'SELECT_TABLE', payload: null });
  };

  const handleSendToKitchen = () => {
    if (!selectedTable || currentOrderItems.length === 0) {
      addToast('Selecciona una mesa y agrega items', 'notification');
      return;
    }

    dispatch({
      type: 'SEND_ORDER_TO_KITCHEN',
      payload: {
        tableId: selectedTable.id,
        tableNumber: selectedTable.number,
        items: currentOrderItems,
        waiterId: 'waiter-1',
      },
    });

    addToast(`Orden enviada a cocina para Mesa ${selectedTable.number}`, 'success');
  };

  const subtotal = currentOrderItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6">
      <div className="lg:w-1/2">
        <h2 className="font-display text-2xl font-bold mb-4 text-restaurant-accent">
          Seleccionar Mesa
        </h2>
        <TableGrid
          onTableSelect={handleTableSelect}
          selectedTableId={selectedTable?.id}
          showStatus={true}
        />

        {selectedTable && (
          <div className="mt-4 p-4 bg-restaurant-card rounded-xl border border-restaurant-accent">
            <p className="text-center">
              <span className="text-restaurant-textMuted">Mesa seleccionada:</span>
              <span className="font-display text-xl font-bold text-restaurant-accent ml-2">
                {selectedTable.number}
              </span>
            </p>
          </div>
        )}

        <div className="mt-6">
          <h2 className="font-display text-2xl font-bold mb-4 text-restaurant-accent">
            Menú
          </h2>
          <div className="bg-restaurant-card rounded-xl p-4 h-[400px] overflow-hidden">
            <MenuBrowser
              onAddToOrder={handleAddItem}
              orderItems={currentOrderItems}
            />
          </div>
        </div>
      </div>

      <div className="lg:w-1/2 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl font-bold text-restaurant-accent">
            Orden Actual
          </h2>
          {currentOrderItems.length > 0 && (
            <button
              onClick={handleClearOrder}
              className="flex items-center gap-2 text-red-400 hover:text-red-300
                transition-colors"
            >
              <Trash2 size={18} />
              Cancelar
            </button>
          )}
        </div>

        <div className="flex-1 bg-restaurant-card rounded-xl p-4 overflow-y-auto">
          {currentOrderItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-restaurant-textMuted">
              <ShoppingCart size={48} className="mb-4 opacity-50" />
              <p>Selecciona una mesa y agrega items del menú</p>
            </div>
          ) : (
            <div className="space-y-3">
              {currentOrderItems.map((item, index) => (
                <div
                  key={`${item.menuItemId}-${index}`}
                  className="bg-restaurant-bg rounded-lg p-3 border border-restaurant-border"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      {item.notes && (
                        <p className="text-sm text-restaurant-accent italic">{item.notes}</p>
                      )}
                      <p className="text-sm text-restaurant-textMuted">
                        ${item.unitPrice.toFixed(2)} c/u
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateQuantity(item.menuItemId, item.notes, item.quantity - 1)}
                        className="p-1 hover:bg-restaurant-border rounded transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.menuItemId, item.notes, item.quantity + 1)}
                        className="p-1 hover:bg-restaurant-border rounded transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 flex justify-between items-center">
                    <span className="font-bold text-restaurant-accent">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleRemoveItem(item.menuItemId, item.notes)}
                      className="p-1 text-red-400 hover:text-red-300 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 bg-restaurant-card rounded-xl p-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold">Subtotal</span>
            <span className="text-2xl font-display font-bold text-restaurant-accent">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <button
            onClick={handleSendToKitchen}
            disabled={!selectedTable || currentOrderItems.length === 0}
            className="w-full py-4 bg-green-600 hover:bg-green-500 disabled:bg-gray-600
              disabled:cursor-not-allowed rounded-xl font-bold text-lg
              transition-colors flex items-center justify-center gap-2"
          >
            <Send size={24} />
            Enviar a Cocina
          </button>
        </div>
      </div>
    </div>
  );
}
