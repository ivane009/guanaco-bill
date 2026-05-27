import { useState } from 'react';
import { X, Printer, Percent, DollarSign, CreditCard, Banknote, QrCode } from 'lucide-react';
import { useRestaurant, PAYMENT_METHODS, TAX_RATE } from '../context/RestaurantContext';

export default function InvoiceModal({ order, onClose }) {
  const { dispatch, addToast } = useRestaurant();
  const [discountType, setDiscountType] = useState('percent');
  const [discountValue, setDiscountValue] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS.EFECTIVO);

  if (!order) return null;

  const subtotal = order.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const discountAmount = discountType === 'percent'
    ? subtotal * (discountValue / 100)
    : discountValue;

  const tax = (subtotal - discountAmount) * TAX_RATE;
  const total = subtotal - discountAmount + tax;

  const handleGenerateInvoice = () => {
    dispatch({
      type: 'CREATE_INVOICE',
      payload: {
        orderId: order.id,
        discount: discountValue,
        discountType,
        paymentMethod,
      },
    });
    addToast('Factura generada exitosamente', 'invoice');
    onClose();
  };

  const handlePrint = () => {
    window.print();
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-restaurant-bg rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto
        border border-restaurant-border print:max-w-none print:max-h-none">
        <div className="p-6" id="invoice-content">
          <div className="text-center mb-6">
            <h1 className="font-display text-3xl font-bold text-restaurant-accent">
              Restaurante El Bistro
            </h1>
            <p className="text-restaurant-textMuted mt-2">
              Fecha: {formatDate(new Date().toISOString())}
            </p>
            <p className="text-restaurant-textMuted">
              Mesa: {order.tableNumber}
            </p>
            <p className="text-restaurant-textMuted text-sm mt-1">
              Orden #: {order.id}
            </p>
          </div>

          <div className="border-t border-b border-restaurant-border py-4 mb-6">
            <table className="w-full">
              <thead>
                <tr className="text-restaurant-textMuted text-sm">
                  <th className="text-left">Artículo</th>
                  <th className="text-center">Cant.</th>
                  <th className="text-right">Precio</th>
                  <th className="text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, index) => (
                  <tr key={`${item.menuItemId}-${index}`} className="border-b border-restaurant-border/50">
                    <td className="py-2">
                      <div>{item.name}</div>
                      {item.notes && (
                        <div className="text-xs text-restaurant-accent italic">{item.notes}</div>
                      )}
                    </td>
                    <td className="text-center py-2">{item.quantity}</td>
                    <td className="text-right py-2">${item.unitPrice.toFixed(2)}</td>
                    <td className="text-right py-2">${(item.unitPrice * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-2 mb-6">
            <div className="flex justify-between">
              <span className="text-restaurant-textMuted">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-restaurant-textMuted">Descuento</span>
              <div className="flex items-center gap-2 flex-1 justify-end">
                <div className="flex rounded-lg overflow-hidden border border-restaurant-border">
                  <button
                    onClick={() => setDiscountType('percent')}
                    className={`px-3 py-1 text-sm flex items-center gap-1 transition-colors
                      ${discountType === 'percent' ? 'bg-restaurant-accent text-restaurant-bg' : 'bg-restaurant-card'}`}
                  >
                    <Percent size={14} />
                  </button>
                  <button
                    onClick={() => setDiscountType('fixed')}
                    className={`px-3 py-1 text-sm flex items-center gap-1 transition-colors
                      ${discountType === 'fixed' ? 'bg-restaurant-accent text-restaurant-bg' : 'bg-restaurant-card'}`}
                  >
                    <DollarSign size={14} />
                  </button>
                </div>
                <input
                  type="number"
                  min="0"
                  max={discountType === 'percent' ? 100 : subtotal}
                  value={discountValue}
                  onChange={(e) => setDiscountValue(Math.max(0, Number(e.target.value)))}
                  className="w-20 px-3 py-1 bg-restaurant-card rounded-lg text-right
                    border border-restaurant-border focus:outline-none
                    focus:border-restaurant-accent"
                />
              </div>
              <span className="w-20 text-right">-${discountAmount.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-restaurant-textMuted">IVA (13%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-xl font-bold pt-2 border-t border-restaurant-border">
              <span>TOTAL</span>
              <span className="text-restaurant-accent">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-restaurant-textMuted mb-2">Método de Pago</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setPaymentMethod(PAYMENT_METHODS.EFECTIVO)}
                className={`p-3 rounded-lg border flex flex-col items-center gap-1 transition-colors
                  ${paymentMethod === PAYMENT_METHODS.EFECTIVO
                    ? 'border-restaurant-accent bg-restaurant-accent/20'
                    : 'border-restaurant-border bg-restaurant-card'
                  }`}
              >
                <Banknote size={24} />
                <span className="text-sm">Efectivo</span>
              </button>
              <button
                onClick={() => setPaymentMethod(PAYMENT_METHODS.TARJETA)}
                className={`p-3 rounded-lg border flex flex-col items-center gap-1 transition-colors
                  ${paymentMethod === PAYMENT_METHODS.TARJETA
                    ? 'border-restaurant-accent bg-restaurant-accent/20'
                    : 'border-restaurant-border bg-restaurant-card'
                  }`}
              >
                <CreditCard size={24} />
                <span className="text-sm">Tarjeta</span>
              </button>
              <button
                onClick={() => setPaymentMethod(PAYMENT_METHODS.QR)}
                className={`p-3 rounded-lg border flex flex-col items-center gap-1 transition-colors
                  ${paymentMethod === PAYMENT_METHODS.QR
                    ? 'border-restaurant-accent bg-restaurant-accent/20'
                    : 'border-restaurant-border bg-restaurant-card'
                  }`}
              >
                <QrCode size={24} />
                <span className="text-sm">QR</span>
              </button>
            </div>
          </div>

          <div className="flex gap-3 print:hidden">
            <button
              onClick={handlePrint}
              className="flex-1 py-3 bg-restaurant-card hover:bg-restaurant-border
                rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <Printer size={20} />
              Imprimir
            </button>
            <button
              onClick={handleGenerateInvoice}
              className="flex-1 py-3 bg-green-600 hover:bg-green-500
                rounded-lg font-semibold transition-colors"
            >
              Cerrar Mesa
            </button>
          </div>
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-restaurant-border rounded-full
            transition-colors print:hidden"
        >
          <X size={24} />
        </button>
      </div>
    </div>
  );
}
