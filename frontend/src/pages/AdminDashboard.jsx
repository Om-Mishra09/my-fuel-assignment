import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import OrderTable from '../components/OrderTable';
import { ShieldCheck, TrendingUp, Clock, Droplets } from 'lucide-react';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/admin/orders');
      setOrders(res.data.orders);
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setIsLoading(false);
    }
  };

  // Analytics Calculations
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const totalOrdersToday = orders.filter(
    (o) => new Date(o.createdAt) >= today
  ).length;

  const pendingDeliveries = orders.filter(
    (o) => o.status === 'PENDING' || o.status === 'ACCEPTED' || o.status === 'OUT_FOR_DELIVERY'
  ).length;

  const totalVolume = orders.reduce((sum, order) => sum + order.quantity, 0);

  const stats = [
    {
      title: 'Total Orders Today',
      value: totalOrdersToday,
      icon: <TrendingUp className="w-6 h-6 text-blue-500" />,
      bg: 'bg-blue-500/10',
    },
    {
      title: 'Pending Deliveries',
      value: pendingDeliveries,
      icon: <Clock className="w-6 h-6 text-yellow-500" />,
      bg: 'bg-yellow-500/10',
    },
    {
      title: 'Total Fuel Volume Sold',
      value: `${totalVolume.toLocaleString()} L`,
      icon: <Droplets className="w-6 h-6 text-primary" />,
      bg: 'bg-primary/10',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <ShieldCheck className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-white tracking-tight">Admin Dashboard</h1>
          </div>
          <p className="text-text-muted">Manage all fuel orders and operational fulfillment.</p>
        </div>
      </div>

      {/* Analytics Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-surface border border-white/5 rounded-2xl p-6 shadow-lg hover:border-white/10 transition-colors flex items-center space-x-4"
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${stat.bg}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm font-medium text-text-muted">{stat.title}</p>
              <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-surface border border-white/5 rounded-2xl shadow-xl overflow-hidden">
        <OrderTable orders={orders} setOrders={setOrders} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default AdminDashboard;
