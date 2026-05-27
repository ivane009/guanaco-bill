import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { generateTables, TABLE_STATUS, ORDER_STATUS, TAX_RATE, PAYMENT_METHODS } from '../data/mockTables';

const RestaurantContext = createContext(null);

const initialState = {
  tables: generateTables(),
  orders: [],
  invoices: [],
  activeView: 'waiter',
  selectedTable: null,
  currentOrderItems: [],
  toasts: [],
  invoiceCounter: 1,
};

function restaurantReducer(state, action) {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, activeView: action.payload };

    case 'SELECT_TABLE':
      return { ...state, selectedTable: action.payload };

    case 'ADD_ITEM_TO_ORDER': {
      const existingIndex = state.currentOrderItems.findIndex(
        item => item.menuItemId === action.payload.menuItemId && item.notes === (action.payload.notes || '')
      );

      if (existingIndex >= 0) {
        const newItems = [...state.currentOrderItems];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + 1,
        };
        return { ...state, currentOrderItems: newItems };
      }

      return {
        ...state,
        currentOrderItems: [
          ...state.currentOrderItems,
          { ...action.payload, quantity: 1 },
        ],
      };
    }

    case 'UPDATE_ITEM_QUANTITY': {
      const { menuItemId, notes, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          currentOrderItems: state.currentOrderItems.filter(
            item => !(item.menuItemId === menuItemId && item.notes === notes)
          ),
        };
      }
      return {
        ...state,
        currentOrderItems: state.currentOrderItems.map(item =>
          item.menuItemId === menuItemId && item.notes === notes
            ? { ...item, quantity }
            : item
        ),
      };
    }

    case 'REMOVE_ITEM': {
      const { menuItemId, notes } = action.payload;
      return {
        ...state,
        currentOrderItems: state.currentOrderItems.filter(
          item => !(item.menuItemId === menuItemId && item.notes === notes)
        ),
      };
    }

    case 'CLEAR_CURRENT_ORDER':
      return { ...state, currentOrderItems: [] };

    case 'SEND_ORDER_TO_KITCHEN': {
      const { tableId, tableNumber, items, waiterId } = action.payload;
      const newOrder = {
        id: `order-${Date.now()}`,
        tableId,
        tableNumber,
        status: ORDER_STATUS.PENDING,
        items,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        waiterId: waiterId || 'waiter-1',
      };

      const updatedTables = state.tables.map(table =>
        table.id === tableId
          ? { ...table, status: TABLE_STATUS.OCCUPIED, currentOrderId: newOrder.id }
          : table
      );

      return {
        ...state,
        orders: [...state.orders, newOrder],
        tables: updatedTables,
        currentOrderItems: [],
        selectedTable: null,
      };
    }

    case 'UPDATE_ORDER_STATUS': {
      const { orderId, status } = action.payload;
      const updatedOrders = state.orders.map(order =>
        order.id === orderId
          ? { ...order, status, updatedAt: new Date().toISOString() }
          : order
      );

      let updatedTables = state.tables;
      if (status === ORDER_STATUS.READY) {
        updatedTables = state.tables.map(table =>
          table.currentOrderId === orderId
            ? { ...table, status: TABLE_STATUS.READY_TO_BILL }
            : table
        );
      }

      return { ...state, orders: updatedOrders, tables: updatedTables };
    }

    case 'CREATE_INVOICE': {
      const { orderId, discount, discountType, paymentMethod } = action.payload;
      const order = state.orders.find(o => o.id === orderId);
      if (!order) return state;

      const subtotal = order.items.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      );

      const discountAmount = discountType === 'percent'
        ? subtotal * (discount / 100)
        : discount;

      const tax = (subtotal - discountAmount) * TAX_RATE;
      const total = subtotal - discountAmount + tax;

      const newInvoice = {
        id: `invoice-${state.invoiceCounter}`,
        orderId,
        tableNumber: order.tableNumber,
        items: order.items,
        subtotal,
        discount: discountAmount,
        tax,
        total,
        paymentMethod,
        createdAt: new Date().toISOString(),
      };

      const updatedTables = state.tables.map(table =>
        table.currentOrderId === orderId
          ? { ...table, status: TABLE_STATUS.FREE, currentOrderId: null }
          : table
      );

      const updatedOrders = state.orders.map(o =>
        o.id === orderId
          ? { ...o, status: ORDER_STATUS.BILLED }
          : o
      );

      return {
        ...state,
        invoices: [...state.invoices, newInvoice],
        orders: updatedOrders,
        tables: updatedTables,
        invoiceCounter: state.invoiceCounter + 1,
      };
    }

    case 'ADD_TOAST': {
      const newToast = {
        id: `toast-${Date.now()}`,
        ...action.payload,
      };
      return { ...state, toasts: [...state.toasts, newToast] };
    }

    case 'REMOVE_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter(t => t.id !== action.payload),
      };

    case 'LOAD_STATE':
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

export function RestaurantProvider({ children }) {
  const [state, dispatch] = useReducer(restaurantReducer, initialState);

  useEffect(() => {
    const savedState = localStorage.getItem('restaurant-state');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      } catch (e) {
        console.error('Failed to load state from localStorage');
      }
    }
  }, []);

  useEffect(() => {
    const stateToSave = {
      tables: state.tables,
      orders: state.orders,
      invoices: state.invoices,
      invoiceCounter: state.invoiceCounter,
    };
    localStorage.setItem('restaurant-state', JSON.stringify(stateToSave));
  }, [state.tables, state.orders, state.invoices, state.invoiceCounter]);

  const addToast = useCallback((message, type = 'success') => {
    dispatch({ type: 'ADD_TOAST', payload: { message, toastType: type } });
    setTimeout(() => {
      dispatch({ type: 'REMOVE_TOAST', payload: `toast-${Date.now()}` });
    }, 3000);
  }, []);

  const value = {
    state,
    dispatch,
    addToast,
    tables: state.tables,
    orders: state.orders,
    invoices: state.invoices,
    activeView: state.activeView,
    selectedTable: state.selectedTable,
    currentOrderItems: state.currentOrderItems,
    toasts: state.toasts,
  };

  return (
    <RestaurantContext.Provider value={value}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error('useRestaurant must be used within a RestaurantProvider');
  }
  return context;
}

export { TABLE_STATUS, ORDER_STATUS, PAYMENT_METHODS, TAX_RATE };
