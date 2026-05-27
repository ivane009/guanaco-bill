import { useMemo } from 'react';
import { useRestaurant, ORDER_STATUS, TAX_RATE } from '../context/RestaurantContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { BarChart3, TrendingUp, DollarSign, ShoppingBag } from 'lucide-react';
import { menuItems } from '../data/menuItems';

export default function Dashboard() {
  const { invoices, orders } = useRestaurant();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayInvoices = invoices.filter(inv => {
    const invDate = new Date(inv.createdAt);
    invDate.setHours(0, 0, 0, 0);
    return invDate.getTime() === today.getTime();
  });

  const todayOrders = orders.filter(order => {
    const orderDate = new Date(order.createdAt);
    orderDate.setHours(0, 0, 0, 0);
    return orderDate.getTime() === today.getTime() && order.status === ORDER_STATUS.BILLED;
  });

  const totalSales = todayInvoices.reduce((sum, inv) => sum + inv.total, 0);
  const ordersServed = todayOrders.length;

  const itemPopularity = useMemo(() => {
    const counts = {};
    todayInvoices.forEach(inv => {
      inv.items.forEach(item => {
        counts[item.name] = (counts[item.name] || 0) + item.quantity;
      });
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [todayInvoices]);

  const ordersByHour = useMemo(() => {
    const hourlyOrders = Array.from({ length: 24 }, (_, i) => ({
      hour: `${i.toString().padStart(2, '0')}:00`,
      ordenes: 0,
      ventas: 0,
    }));

    orders.forEach(order => {
      if (order.status === ORDER_STATUS.BILLED) {
        const hour = new Date(order.updatedAt).getHours();
        const invoice = invoices.find(inv => inv.orderId === order.id);
        if (invoice) {
          hourlyOrders[hour].ordenes += 1;
          hourlyOrders[hour].ventas += invoice.total;
        }
      }
    });

    const currentHour = new Date().getHours();
    return hourlyOrders.slice(0, currentHour + 1);
  }, [orders, invoices]);

  const topItems = itemPopularity.length > 0 ? itemPopularity : [
    { name: 'Sin datos', count: 0 },
  ];

  return (
    <div className="h-full overflow-y-auto">
      <div className="flex items-center gap-3 mb-6">
        <BarChart3 size={32} className="text-restaurant-accent" />
        <h1 className="font-display text-3xl font-bold text-restaurant-accent">
          Dashboard
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-restaurant-card rounded-xl p-6 border border-restaurant-border">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-600/20 rounded-lg">
              <DollarSign size={28} className="text-green-500" />
            </div>
            <div>
              <p className="text-restaurant-textMuted text-sm">Ventas del día</p>
              <p className="text-3xl font-display font-bold text-restaurant-accent">
                ${totalSales.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-restaurant-card rounded-xl p-6 border border-restaurant-border">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-600/20 rounded-lg">
              <ShoppingBag size={28} className="text-blue-500" />
            </div>
            <div>
              <p className="text-restaurant-textMuted text-sm">Órdenes servidas</p>
              <p className="text-3xl font-display font-bold text-restaurant-accent">
                {ordersServed}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-restaurant-card rounded-xl p-6 border border-restaurant-border">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-600/20 rounded-lg">
              <TrendingUp size={28} className="text-purple-500" />
            </div>
            <div>
              <p className="text-restaurant-textMuted text-sm">Ticket promedio</p>
              <p className="text-3xl font-display font-bold text-restaurant-accent">
                ${ordersServed > 0 ? (totalSales / ordersServed).toFixed(2) : '0.00'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-restaurant-card rounded-xl p-6 border border-restaurant-border">
          <h2 className="text-xl font-bold mb-4">Items más vendidos</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topItems} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis type="number" stroke="#9ca3af" />
                <YAxis dataKey="name" type="category" stroke="#9ca3af" width={120} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#252525',
                    border: '1px solid #333',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="count" fill="#f59e0b" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-restaurant-card rounded-xl p-6 border border-restaurant-border">
          <h2 className="text-xl font-bold mb-4">Órdenes y ventas por hora</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ordersByHour}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="hour" stroke="#9ca3af" />
                <YAxis yAxisId="left" stroke="#9ca3af" />
                <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#252525',
                    border: '1px solid #333',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="ordenes"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6' }}
                  name="Órdenes"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="ventas"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: '#10b981' }}
                  name="Ventas ($)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-restaurant-card rounded-xl p-6 border border-restaurant-border">
        <h2 className="text-xl font-bold mb-4">Facturas del día</h2>
        {todayInvoices.length === 0 ? (
          <p className="text-restaurant-textMuted text-center py-8">
            No hay facturas generadas hoy
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-restaurant-textMuted text-sm border-b border-restaurant-border">
                  <th className="text-left py-2">Factura</th>
                  <th className="text-left py-2">Mesa</th>
                  <th className="text-left py-2">Hora</th>
                  <th className="text-left py-2">Método</th>
                  <th className="text-right py-2">Subtotal</th>
                  <th className="text-right py-2">Descuento</th>
                  <th className="text-right py-2">IVA</th>
                  <th className="text-right py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {todayInvoices.map((inv) => (
                  <tr key={inv.id} className="border-b border-restaurant-border/50">
                    <td className="py-3 font-mono">{inv.id}</td>
                    <td className="py-3">{inv.tableNumber}</td>
                    <td className="py-3">
                      {new Date(inv.createdAt).toLocaleTimeString('es-ES', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3 capitalize">{inv.paymentMethod}</td>
                    <td className="py-3 text-right">${inv.subtotal.toFixed(2)}</td>
                    <td className="py-3 text-right text-red-400">
                      ${inv.discount > 0 ? `-${inv.discount.toFixed(2)}` : '0.00'}
                    </td>
                    <td className="py-3 text-right">${inv.tax.toFixed(2)}</td>
                    <td className="py-3 text-right font-bold text-restaurant-accent">
                      ${inv.total.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
