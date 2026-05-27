export const TABLE_STATUS = {
  FREE: 'free',
  OCCUPIED: 'occupied',
  READY_TO_BILL: 'ready_to_bill',
};

export const ORDER_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  READY: 'ready',
  BILLED: 'billed',
};

export const PAYMENT_METHODS = {
  EFECTIVO: 'efectivo',
  TARJETA: 'tarjeta',
  QR: 'qr',
};

export const generateTables = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    id: `table-${i + 1}`,
    number: i + 1,
    status: TABLE_STATUS.FREE,
    currentOrderId: null,
  }));
};

export const TAX_RATE = 0.13;
